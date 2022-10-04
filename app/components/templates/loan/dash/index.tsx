import { prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Card, { StatusCards } from "~/components/organisms/card";
import { Item, Menu } from "~/components/organisms/menu";
import Table, { Column } from "~/components/organisms/table";

import { getMonthName, prettyDateTime } from "~/lib/date";
import { T, useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";
import { GroupedLoan, Loan } from "../data";

export const LoanActions = (row: Pick<Loan, "id" | "confirmed">) => {
  return (
    <Menu>
      <T id="view">
        <Item
          to={`/member/loans/${row.id}`}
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
                to={`/member/loans/${row.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Item>
            </T>
            <T id="delete">
              <Item
                to={`/member/loans/${row.id}/delete`}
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

export const useDeclinedLoanColumns: () => Column<Loan>[] = () => {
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
      header: _("error-message"),
      accessor: "message",
      columnClassName: "red",
      format: OrBlankComponent(),
    },
  ];
};

export const usePendingLoanColumns: () => Column<Loan>[] = () => {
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
  ];
};

export const useGroupedLoansColumns: () => Column<GroupedLoan>[] = () => {
  const { _ } = useFluent();

  return [
    {
      header: _("month"),
      accessor: "created_month",
      format: (date) => getMonthName(new Date(date)),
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

export const LoanDashCards = (
  { pending, declined, grouped_loans }: LoansDashProps,
) => {
  const current_month = grouped_loans.find(({ created_month }) => {
    if (!created_month) return;
    const created_date = new Date(created_month);
    const current_date = new Date();
    return (
      created_date.getMonth() === current_date.getMonth() &&
      created_date.getFullYear() === current_date.getFullYear()
    );
  });

  const { _ } = useFluent();

  return (
    <StatusCards
      keyProp="subtitle"
      cards={[
        {
          title: (declined?.length ?? 0).toString(),
          subtitle: _("loan-state", {
            state: "declined",
          }),
        },
        {
          title: (pending?.length ?? 0).toString(),
          subtitle: _("loan-state", {
            state: "pending",
          }),
        },
        {
          title: (current_month?.loans_number ?? 0).toString(),
          subtitle: _("loans-month"),
        },
        {
          title: current_month?.total_amount
            ? prettyPrice(current_month?.total_amount, {
              decimals: 0,
              currency: "RWF",
            })
            : "0 RWF",
          subtitle: _("lent-money-month"),
        },
      ]}
    />
  );
};

interface LoansDashProps {
  pending: Loan[];
  declined: Loan[];
  grouped_loans: GroupedLoan[];
}

export const LoansDash = (
  { pending, declined, grouped_loans }: LoansDashProps,
) => {
  const { _ } = useFluent();

  const declinedLoanColumns = useDeclinedLoanColumns();
  const pendingLoanColumns = usePendingLoanColumns();
  const groupedLoansColumns = useGroupedLoansColumns();

  return (
    <Stack
      column
      align="stretch"
      style={{ maxWidth: 1300 }}
    >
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
          <T id="request-loan" vars={{ format: "title" }}>
            <Button
              to="/member/loans/request"
              prefix={<Icons.PlusInline />}
              size="small"
            >
              Request loan
            </Button>
          </T>
          <T id="history">
            <Button
              to="/member/loans/history"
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
      <LoanDashCards {...{ pending, declined, grouped_loans }} />
      <Spacer />
      <T id="loan-state" vars={{ state: "declined" }}>
        <h3>Declined loans</h3>
      </T>
      <T id="loan-state-text" vars={{ state: "declined" }}>
        <p>
          These are the loan requests that have been declined. You can resolve
          errrors and try again
        </p>
      </T>
      {declined?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={declinedLoanColumns}
            rows={declined}
            rowActions={LoanActions}
          >
            <style>{`.red {color: var(--error-color)}`}</style>
          </Table>
        )
        : (
          <T id="no-loan-state" vars={{ state: "declined" }}>
            <Card>
              No declined loans
            </Card>
          </T>
        )}
      <Spacer />

      <T id="loan-state" vars={{ state: "pending" }}>
        <h3>Pending loans</h3>
      </T>

      <T id="loan-state-text" vars={{ state: "pending" }}>
        <p>
          These are loan requests that haven't been reviewed yet.
        </p>
      </T>
      {pending?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={pendingLoanColumns}
            rows={pending}
            rowActions={LoanActions}
          >
            <style>{`.red {color: var(--error-color)}`}</style>
          </Table>
        )
        : (
          <T id="loan-state" vars={{ state: "pending" }}>
            <Card>
              No pending loans
            </Card>
          </T>
        )}
      <Spacer />
      <T id="loan-summary">
        <h3>Loan summary</h3>
      </T>
      <T id="loan-summary-month">
        <p>
          Your past loans for this year grouped by month
        </p>
      </T>
      <Table
        keyColumn="created_month"
        columns={groupedLoansColumns}
        rows={grouped_loans}
        empty={_("table-empty")}
      >
      </Table>
      <Spacer block={0.5} />
    </Stack>
  );
};
