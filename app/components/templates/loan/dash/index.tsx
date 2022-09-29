import { prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Card, { StatusCards } from "~/components/organisms/card";
import { Item, Menu } from "~/components/organisms/menu";
import Table, { Column } from "~/components/organisms/table";

import { getMonthName, prettyDateTime } from "~/lib/date";
import { T } from "~/lib/l10n";
import { OrBlank } from "~/lib/util/string";
import { GroupedLoan, Loan } from "../data";

export const LoanActions = (row: Pick<Loan, "id" | "confirmed">) => {
  return (
    <Menu>
      <Item
        to={`/member/loans/${row.id}`}
        prefix={<Icons.Show />}
      >
        View
      </Item>
      {!row.confirmed
        ? (
          <>
            <Item
              to={`/member/loans/${row.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Item>
            <Item
              to={`/member/loans/${row.id}/delete`}
              prefix={<Icons.Delete />}
            >
              Delete
            </Item>
          </>
        )
        : null}
    </Menu>
  );
};

export const declinedLoanColumns: Column<Loan>[] = [
  {
    header: "Time",
    accessor: "created_at",
    format: (date) => prettyDateTime(new Date(date)),
  },
  {
    header: "Amount",
    accessor: "amount",
    format: (amount, row) => prettyPrice(amount, row.currency.toUpperCase()),
    numeral: true,
  },
  {
    header: "Details",
    accessor: "reason",
    format: OrBlank(),
  },
  {
    header: "Error message",
    accessor: "message",
    columnClassName: "red",
    format: OrBlank(),
  },
];

export const pendingLoanColumns: Column<Loan>[] = [
  {
    header: "Time",
    accessor: "created_at",
    format: (date) => prettyDateTime(new Date(date)),
  },
  {
    header: "Amount",
    accessor: "amount",
    format: (amount, row) => prettyPrice(amount, row.currency.toUpperCase()),
    numeral: true,
  },
  {
    header: "Details",
    accessor: "reason",
    format: OrBlank(),
  },
];

export const groupedLoansColumns: Column<GroupedLoan>[] = [
  {
    header: "Month",
    accessor: "created_month",
    format: (date) => getMonthName(new Date(date)),
  },
  {
    header: "Total Amount (RWF)",
    numeral: true,
    accessor: "total_amount",
    format: (e) => prettyPrice(e, { decimals: 0, currency: "" }),
  },
];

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

  return (
    <StatusCards
      keyProp="subtitle"
      cards={[
        {
          title: (declined?.length ?? 0).toString(),
          subtitle: "Declined loans",
        },
        {
          title: (pending?.length ?? 0).toString(),
          subtitle: "Pending loans",
        },
        {
          title: (current_month?.loans_number ?? 0).toString(),
          subtitle: "Loans this month",
        },
        {
          title: current_month?.total_amount
            ? prettyPrice(current_month?.total_amount, {
              decimals: 0,
              currency: "RWF",
            })
            : "0 RWF",
          subtitle: "Borrowed money this month",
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
        <T id="loans">
          <h1>Loans</h1>
        </T>
        <Spacer y={0.5} />
        <Stack direction="row" gap={8}>
          <Button
            to="/member/loans/request"
            prefix={<Icons.PlusInline />}
            size="small"
          >
            Request loan
          </Button>
          <Button
            to="/member/loans/history"
            prefix={<Icons.Calendar />}
            variant="inline"
            size="small"
          >
            History
          </Button>
        </Stack>
        <Spacer x={0.25} />
      </Stack>
      <LoanDashCards {...{ pending, declined, grouped_loans }} />
      <Spacer />
      <h3>Declined loans</h3>
      <p>
        These are the loan requests that have been declined. You can resolve
        errrors and try again
      </p>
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
          <Card>
            No declined loans
          </Card>
        )}
      <Spacer />
      <h3>Pending loans</h3>
      <p>
        These are loan requests that haven't been reviewed yet.
      </p>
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
          <Card>
            No pending loans
          </Card>
        )}
      <Spacer />
      <h3>Loan summary</h3>
      <p>
        Your past loans for this year grouped by month
      </p>
      <Table
        keyColumn="created_month"
        columns={groupedLoansColumns}
        rows={grouped_loans}
      >
      </Table>
      <Spacer block={0.5} />
    </Stack>
  );
};
