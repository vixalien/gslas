import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { prettyNumber, prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { StatusCards } from "~/components/organisms/card";
import Table, { Column } from "~/components/organisms/table";
import { Contribution } from "~/components/templates/contribution";
import { Member } from "~/components/templates/member";

import { prettyDateTime } from "~/lib/date";
import { count } from "~/lib/db";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import { OrBlankComponent } from "~/lib/util/string";

export type IContribution = Contribution & {
  initiator: Pick<Member, "id" | "names" | "terminated">;
};

interface LoaderData {
  newer: IContribution[];
  updated: IContribution[];
  this_month: number;
}

export const getColumns = (error_message?: boolean) => {
  const { _ } = useFluent();

  const newerColumns: Column<IContribution>[] = [
    {
      header: _("member"),
      accessor: "initiator",
      format: (initiator: IContribution["initiator"]) => {
        return (
          <Link
            className="text link-text"
            to={`/leader/members/${initiator.id}`}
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
            <T id="edit">
              <Button
                size="small"
                to={`/leader/contributions/${row.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
            </T>
          </Stack>
        );
      },
    },
  ];

  return newerColumns;
};

const Contributions = () => {
  const { _ } = useFluent();
  const { this_month, newer, updated } = useLoaderData<LoaderData>();

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="contributions" vars={{ capitalization: "uppercase" }}>
          <h1>Contributions</h1>
        </T>
        <Spacer y={0.5} />

        <Stack direction="row" gap={8}>
          <T id="history">
            <Button
              to="/leader/contributions/history"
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
            subtitle: _("contribution-state", { state: "new" }),
          },
          {
            title: prettyNumber(updated.length),
            subtitle: _("contribution-state", { state: "updated" }),
          },
          {
            title: prettyNumber(this_month),
            subtitle: _("contributions-this-month"),
          },
        ]}
      />
      <Spacer />
      <T id="contribution-state" vars={{ state: "new" }}>
        <h3>New contributions</h3>
      </T>
      <Table
        keyColumn="id"
        columns={getColumns()}
        rows={newer}
        empty={_("nothing")}
      />
      <Spacer />
      <T id="contribution-state" vars={{ state: "updated" }}>
        <h3>Updated contributions</h3>
      </T>
      <Table
        keyColumn="id"
        columns={getColumns(true)}
        rows={updated}
        empty={_("nothing")}
      />
    </Stack>
  );
};

export default Contributions;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("contribution")
    .select("*,initiator:initiator_id(id,names,terminated)")
    .eq("group_id", user.group_id)
    .eq("deleted", false);

  if (error) throw error;

  return {
    newer: data?.filter((c) => !c.reviewed),
    updated: data?.filter((c) =>
      c.reviewed === true && c.needs_review === true
    ),
    this_month: await count(
      supabase,
      "contribution",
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
