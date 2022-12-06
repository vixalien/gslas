import { prettyPrice } from "written";
import { BooleanIndicatorComponent } from "~/components/atoms/boolean-indicator";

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
import { GroupedLoan, Loan, LoanWithDeposits } from "../data";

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
      header: _("name"),
      accessor: "name",
      format: OrBlankComponent(),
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
      header: _("monthly"),
      accessor: "monthly",
      format: (value: any) => <BooleanIndicatorComponent value={value} />,
    },
    {
      header: _("actions"),
      accessor: "actions",
      getValue: (row) => {
        return (
          <Stack>
            <T id="details">
              <Button
                size="small"
                to={`/member/loans/${row.id}`}
                prefix={<Icons.Info />}
              >
                Details
              </Button>
            </T>
            <T id="edit">
              <Button
                size="small"
                to={`/member/loans/${row.id}/edit`}
                prefix={<Icons.Edit />}
                variant="inline"
              >
                Edit
              </Button>
            </T>
          </Stack>
        );
      },
    },
  ];
};

export const usePendingLoanColumns: () => Column<Loan>[] = () => {
  const { _ } = useFluent();

  return [
    {
      header: _("name"),
      accessor: "name",
      format: OrBlankComponent(),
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
      header: _("monthly"),
      accessor: "monthly",
      format: (value: any) => <BooleanIndicatorComponent value={value} />,
    },
    {
      header: _("actions"),
      accessor: "actions",
      getValue: (row) => {
        return (
          <Stack>
            <T id="details">
              <Button
                size="small"
                to={`/member/loans/${row.id}`}
                prefix={<Icons.Info />}
              >
                Details
              </Button>
            </T>
            <T id="edit">
              <Button
                size="small"
                to={`/member/loans/${row.id}/edit`}
                prefix={<Icons.Edit />}
                variant="inline"
              >
                Edit
              </Button>
            </T>
          </Stack>
        );
      },
    },
  ];
};

export const useGroupedLoansColumns: () => Column<GroupedLoan>[] = () => {
  const { _, l10n } = useFluent();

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

export const useOutstandingLoansColumns: () => Column<LoanWithDeposits>[] =
  () => {
    const { _ } = useFluent();

    return [
      {
        header: _("name"),
        accessor: "name",
        format: OrBlankComponent(),
      },
      {
        header: _("time"),
        accessor: "created_at",
        format: (date) => prettyDateTime(new Date(date)),
      },
      {
        header: _("paid-over-total-amount"),
        accessor: "paid",
        numeral: true,
        getValue: (row: LoanWithDeposits) => {
          const total_paid = row.deposits.reduce((acc, deposit) => {
            return acc + deposit.amount;
          }, 0);
          return (
            <>
              {prettyPrice(total_paid, {
                currency: "",
                decimals: 0,
              })}/{prettyPrice(row.amount, { currency: "", decimals: 0 })}
            </>
          );
        },
      },
      {
        header: _("monthly"),
        accessor: "monthly",
        format: (value: any) => <BooleanIndicatorComponent value={value} />,
      },
      {
        header: _("actions"),
        accessor: "actions",
        getValue: (row) => {
          return (
            <Stack>
              <T id="details">
                <Button
                  size="small"
                  to={`/member/loans/${row.id}`}
                  prefix={<Icons.Info />}
                >
                  Details
                </Button>
              </T>
              <T id="edit">
                <Button
                  size="small"
                  to={`/member/loans/${row.id}/edit`}
                  prefix={<Icons.Edit />}
                  variant="inline"
                >
                  Edit
                </Button>
              </T>
            </Stack>
          );
        },
      },
    ];
  };

export const LoanDashCards = (
  { pending, declined, grouped_loans, outstanding }: LoansDashProps,
) => {
  const { _ } = useFluent();

  return (
    <StatusCards
      keyProp="subtitle"
      cards={[
        {
          title: (outstanding?.length ?? 0).toString(),
          subtitle: _("loan-state", { state: "outstanding" }),
        },
        {
          title: outstanding?.length
            ? prettyPrice(
              outstanding.reduce((acc, loan) => {
                return acc +
                  (loan.amount - loan.deposits.reduce((acc, deposit) => {
                    return acc + deposit.amount;
                  }, 0));
              }, 0),
              {
                decimals: 0,
                currency: "RWF ",
              },
            )
            : "0 RWF",
          subtitle: _("outstanding-balance"),
        },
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
      ]}
    />
  );
};

interface LoansDashProps {
  pending: LoanWithDeposits[];
  declined: LoanWithDeposits[];
  outstanding: LoanWithDeposits[];
  grouped_loans: GroupedLoan[];
}

export const LoansDash = (
  { pending, declined, grouped_loans, outstanding = [] }: LoansDashProps,
) => {
  const { _ } = useFluent();

  const declinedLoanColumns = useDeclinedLoanColumns();
  const pendingLoanColumns = usePendingLoanColumns();
  const groupedLoansColumns = useGroupedLoansColumns();
  const outstandingLoansColumns = useOutstandingLoansColumns();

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
      <LoanDashCards {...{ pending, declined, grouped_loans, outstanding }} />
      <Spacer />
      <T id="loan-state" vars={{ state: "outstanding" }}>
        <h3>Outstanding Loans</h3>
      </T>
      <T id="loan-state-text" vars={{ state: "declined" }}>
        <p>
          These are loans that haven't been paid back yet.
        </p>
      </T>
      {outstanding?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={outstandingLoansColumns}
            rows={outstanding}
          >
            <style>{`.red {color: var(--error-color)}`}</style>
          </Table>
        )
        : (
          <T id="no-loan-state" vars={{ state: "outstanding" }}>
            <Card>
              These are loans that you haven't paid yet.
            </Card>
          </T>
        )}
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
