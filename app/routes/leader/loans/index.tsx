import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { prettyNumber, prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import error from "~/components/molecules/error";
import { StatusCards } from "~/components/organisms/card";
import Table, { Column } from "~/components/organisms/table";
import {
  Loan,
  LoanWithInitiatorAndDeposits,
  useLeaderLoanColumns,
  useLoanColumns,
} from "~/components/templates/loan";
import { Member } from "~/components/templates/member";

import { prettyDateTime } from "~/lib/date";
import { count } from "~/lib/db";
import { T } from "~/lib/l10n";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";
import { OrBlankComponent } from "~/lib/util/string";
import request from "~/routes/member/loans/request";

interface LoaderData {
  newer: LoanWithInitiatorAndDeposits[];
  updated: LoanWithInitiatorAndDeposits[];
  this_month: number;
}

export const getColumns = (error_message?: boolean) => {
  const newerColumns: Column<LoanWithInitiatorAndDeposits>[] = [
    {
      header: "Member",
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
      header: "time",
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: "amount",
      accessor: "amount",
      format: (amount, row) => prettyPrice(amount, row.currency.toUpperCase()),
      numeral: true,
    },
    {
      header: "details",
      accessor: "reason",
      format: OrBlankComponent(),
    },
    {
      header: "tx-number",
      accessor: "tx",
      format: OrBlankComponent(),
    },
    {
      header: "status",
      accessor: "confirmed",
      format: (value, row) => {
        if (!row.reviewed) return "Not yet reviewed";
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
                  <Icons.Pass /> Approved
                </>
              )
              : (
                <>
                  <Icons.Fail /> Rejected
                </>
              )}
          </div>
        );
      },
    },
    ...(error_message
      ? [{
        header: "error-message",
        accessor: "message",
        columnClassName: "red",
        format: OrBlankComponent(),
      }]
      : []),
    {
      header: "actions",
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
  const { this_month, newer, updated } = useLoaderData<LoaderData>();
  const loanColumns = useLeaderLoanColumns({
    showStatus: false,
    calcPaid: false,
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
          <Button
            to="/leader/loans/history"
            prefix={<Icons.Calendar />}
            variant="inline"
            size="small"
          >
            History
          </Button>
        </Stack>

        <Spacer y={0.5} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(newer.length),
            subtitle: "New Loans",
          },
          {
            title: prettyNumber(updated.length),
            subtitle: "Updated Loans",
          },
          {
            title: prettyNumber(this_month),
            subtitle: "Loans this month",
          },
          {
            title: prettyNumber(this_month),
            subtitle: "Loans this month",
          },
        ]}
      />
      <Spacer />
      <h3>New loans</h3>
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={newer}
        empty="Nothing"
      />
      <Spacer />
      <h3>Updated loans</h3>
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={updated}
        empty="Nothing"
      />
    </Stack>
  );
};

export default Loans;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<LoanWithInitiatorAndDeposits>("loan")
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
    this_month: await count(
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
