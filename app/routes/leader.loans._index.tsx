import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { prettyNumber, prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { StatusCards } from "~/components/organisms/card";
import Table, { Column } from "~/components/organisms/table";
import {
  LoanWithInitiatorAndDeposits,
  useLeaderLoanColumns,
} from "~/components/templates/loan";

import { prettyDateTime } from "~/lib/date";
import { count } from "~/lib/db";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import { OrBlankComponent } from "~/lib/util/string";

interface LoaderData {
  outstanding: LoanWithInitiatorAndDeposits[];
  newer: LoanWithInitiatorAndDeposits[];
  updated: LoanWithInitiatorAndDeposits[];
  this_month: number;
}

export const getColumns = (error_message?: boolean) => {
  const { _ } = useFluent();

  const newerColumns: Column<LoanWithInitiatorAndDeposits>[] = [
    {
      header: _("member"),
      accessor: "initiator",
      format: (initiator: LoanWithInitiatorAndDeposits["initiator"]) => {
        return (
          <Link
            className="text link-text"
            to={`/member/${initiator.id}`}
          >
            {initiator.names}
          </Link>
        );
      },
    },
    {
      header: _("time"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("amount"),
      accessor: "amount",
      format: (amount, row) => prettyPrice(amount, row.currency.toUpperCase()),
      numeral: true,
    },
    {
      header: _("details"),
      accessor: "reason",
      format: OrBlankComponent(),
    },
    {
      header: _("tx-number"),
      accessor: "tx",
      format: OrBlankComponent(),
    },
    {
      header: _("status"),
      accessor: "confirmed",
      format: (value, row) => {
        if (!row.reviewed) return _("not-yet-reviewed");
        return (
          <div
            style={{
              color: value
                ? "var(--success-color-dark)"
                : "var(--warning-color-dark)",
            }}
          >
            {value
              ? (
                <>
                  <Icons.Pass />{" "}
                  <T id="approved">
                    <span>Approved</span>
                  </T>
                </>
              )
              : (
                <>
                  <Icons.Fail />{" "}
                  <T id="declined">
                    <span>Declined</span>
                  </T>
                </>
              )}
          </div>
        );
      },
    },
    ...(error_message
      ? [{
        header: _("error-message"),
        accessor: "message",
        columnClassName: "red",
        format: OrBlankComponent(),
      }]
      : []),
    {
      header: _("actions"),
      accessor: "actions",
      getValue: (row) => {
        return (
          <Stack>
            <Button
              size="small"
              to={`/leader/loans/${row.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Button>
          </Stack>
        );
      },
    },
  ];

  return newerColumns;
};

const Loans = () => {
  const { _ } = useFluent();
  const { this_month, newer, outstanding, updated } = useLoaderData<
    LoaderData
  >();
  const loanColumns = useLeaderLoanColumns({
    showStatus: false,
    calcPaid: false,
  });
  const outstandingLoanColumns = useLeaderLoanColumns({
    showStatus: false,
    calcPaid: true,
  });

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="loans" vars={{ capitalization: "uppercase" }}>
          <h1>Loans</h1>
        </T>
        <Spacer y={0.5} />

        <Stack direction="row" gap={8}>
          <T id="history">
            <Button
              to="/leader/loans/history"
              prefix={<Icons.Calendar />}
              variant="inline"
              size="small"
            >
              History
            </Button>
          </T>
        </Stack>

        <Spacer y={0.5} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(newer.length),
            subtitle: _("loan-state", { state: "new" }),
          },
          {
            title: prettyNumber(updated.length),
            subtitle: _("loan-state", { state: "updated" }),
          },
          {
            title: prettyNumber(outstanding.length),
            subtitle: _("loan-state", { state: "outstanding" }),
          },
          {
            title: prettyNumber(this_month),
            subtitle: _("loans-this-month"),
          },
        ]}
      />
      <Spacer />
      <T id="loan-state" vars={{ state: "new" }}>
        <h3>New loans</h3>
      </T>
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={newer}
        empty={_("nothing")}
      />
      <Spacer />
      <T id="loan-state" vars={{ state: "updated" }}>
        <h3>Updated loans</h3>
      </T>
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={updated}
        empty={_("nothing")}
      />
      <Spacer />
      <T id="loan-state" vars={{ state: "outstanding" }}>
        <h3>Outstanding loans</h3>
      </T>
      <Table
        keyColumn="id"
        columns={outstandingLoanColumns}
        rows={outstanding}
        empty={_("nothing")}
      />
    </Stack>
  );
};

export default Loans;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("loan")
    .select(
      "*,initiator:initiator_id(id,names,terminated),deposits:deposit (id,amount,created_at)",
    )
    .eq("group_id", user.group_id)
    .eq("deleted", false);

  if (error) throw error;

  return {
    newer: data?.filter((c) => !c.reviewed),
    updated: data?.filter((c) =>
      c.reviewed === true && c.needs_review === true
    ),
    outstanding: data?.filter((c) =>
      c.reviewed === true && c.needs_review === false && c.paid === false
    ),
    this_month: await count(
      supabase,
      "loan",
      (q) =>
        q.eq("group_id", user.group_id)
          .lt("created_at", new Date().toISOString())
          .gte(
            "created_at",
            new Date(new Date().setMonth(new Date().getMonth() - 1))
              .toISOString(),
          )
          .eq("deleted", false)
          .eq("reviewed", true)
          .eq("needs_review", false),
    ),
  } as LoaderData;
};
