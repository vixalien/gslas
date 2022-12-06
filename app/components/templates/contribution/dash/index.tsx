import { prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Card, { StatusCards } from "~/components/organisms/card";
import { Item, Menu } from "~/components/organisms/menu";
import Table, { Column } from "~/components/organisms/table";

import { getMonthName, prettyDateTime } from "~/lib/date";
import { l10nHelper, T, useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";

import { Contribution, GroupedContribution } from "../data";

export const useDeclinedColumns: () => Column<Contribution>[] = () => {
  const { _ } = useFluent();

  return [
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
      header: _("error-message"),
      accessor: "message",
      columnClassName: "red",
      format: OrBlankComponent(),
    },
  ];
};

export const usePendingColumns: () => Column<Contribution>[] = () => {
  const { _ } = useFluent();

  return [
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
  ];
};

export const useGroupedContributionsColumns: () => Column<
  GroupedContribution
>[] = () => {
  const { _ } = useFluent();

  return [
    {
      header: _("month"),
      accessor: "created_month",
      format: (date) =>
        getMonthName(new Date(date), l10nHelper.currentLocales[0]),
    },
    {
      header: _("total-amount", {
        currency: "RWF",
      }),
      numeral: true,
      accessor: "total_amount",
      format: (e) => prettyPrice(e, { decimals: 0, currency: "" }),
    },
  ];
};

export const ContributionActions = (
  row: Pick<Contribution, "id" | "confirmed">,
) => {
  return (
    <Menu>
      <T id="view">
        <Item
          to={`/member/contributions/${row.id}`}
          prefix={<Icons.Show />}
        >
          View
        </Item>
      </T>
      {!row.confirmed
        ? (
          <>
            <T id="edit">
              <Item
                to={`/member/contributions/${row.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Item>
            </T>
            <T id="edit">
              <Item
                to={`/member/contributions/${row.id}/delete`}
                prefix={<Icons.Delete />}
              >
                Delete
              </Item>
            </T>
          </>
        )
        : null}
    </Menu>
  );
};

export const ContributionDashCards = (
  { pending, declined, grouped_contributions }: ContributionsPageProps,
) => {
  const { _ } = useFluent();

  const current_month = grouped_contributions.find(({ created_month }) => {
    if (!created_month) return;
    const created_date = new Date(created_month);
    const current_date = new Date();
    return (
      created_date.getMonth() === current_date.getMonth() &&
      created_date.getFullYear() === current_date.getFullYear()
    );
  });

  return (
    <StatusCards
      keyProp="subtitle"
      cards={[
        {
          title: (declined?.length ?? 0).toString(),
          subtitle: _("contribution-state", {
            state: "declined",
          }),
        },
        {
          title: (pending?.length ?? 0).toString(),
          subtitle: _("contribution-state", {
            state: "pending",
          }),
        },
        {
          title: (current_month?.contributions_number ?? 0).toString(),
          subtitle: _("contributions-month"),
        },
        {
          title: current_month?.total_amount
            ? prettyPrice(current_month?.total_amount, {
              decimals: 0,
              currency: "RWF",
            })
            : "0 RWF",
          subtitle: _("contributed-money-month"),
        },
      ]}
    />
  );
};

interface ContributionsPageProps {
  pending: Contribution[];
  declined: Contribution[];
  grouped_contributions: GroupedContribution[];
}

export const ContributionsPage = (
  { pending, declined, grouped_contributions }: ContributionsPageProps,
) => {
  const declinedColumns = useDeclinedColumns();
  const pendingColumns = usePendingColumns();
  const groupedContributionsColumns = useGroupedContributionsColumns();
  const { _ } = useFluent();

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
          <T id="contribute" vars={{ format: "normal" }}>
            <Button
              to="/member/contributions/new"
              prefix={<Icons.PlusInline />}
              size="small"
            >
              Contribute
            </Button>
          </T>
          <T id="history">
            <Button
              to="/member/contributions/history"
              prefix={<Icons.Calendar />}
              variant="inline"
              size="small"
            >
              History
            </Button>
          </T>
        </Stack>
        <Spacer x={0.25} />
      </Stack>
      <ContributionDashCards
        {...{ declined, grouped_contributions, pending }}
      />
      <Spacer />
      <T id="contribution-state" vars={{ state: "declined" }}>
        <h3>Declined contributions</h3>
      </T>
      <T id="contribution-state-text" vars={{ state: "declined" }}>
        <p>
          These are contributions that were reviewed but were declined. Check
          and resolve errors and try again.
        </p>
      </T>
      {declined?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={declinedColumns}
            rows={declined}
            rowActions={ContributionActions}
            empty={_("table-empty")}
          >
            <style>{`.red {color: var(--error-color);}`}</style>
          </Table>
        )
        : (
          <T id="no-contribution-state" vars={{ state: "declined" }}>
            <Card>No declined contributions</Card>
          </T>
        )}
      <Spacer />
      <T id="contribution-state" vars={{ state: "pending" }}>
        <h3>Pending contributions</h3>
      </T>

      <T id="contribution-state-text" vars={{ state: "pending" }}>
        <p>
          These are contributions that haven't been confirmed yet
        </p>
      </T>
      {pending?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={pendingColumns}
            rows={pending}
            rowActions={ContributionActions}
            empty={_("table-empty")}
          />
        )
        : (
          <T id="no-contribution-state" vars={{ state: "pending" }}>
            <Card>No pending contributions</Card>
          </T>
        )}

      <Spacer />
      <T id="contribution-summary">
        <h3>Contributions summary</h3>
      </T>
      <T id="contribution-summary-text">
        <p>Your past contributions for this year grouped by month</p>
      </T>
      <Table
        keyColumn="created_month"
        columns={groupedContributionsColumns}
        rows={grouped_contributions}
        empty={_("table-empty")}
      >
      </Table>
      <Spacer block={0.5} />
    </Stack>
  );
};
