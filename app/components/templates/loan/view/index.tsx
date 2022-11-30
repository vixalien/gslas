import { prettyPrice } from "written";

import BooleanIndicator from "~/components/atoms/boolean-indicator";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description, { Keyset } from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import Table, { Column } from "~/components/organisms/table";

import { groupDeposits, useBalancedDepositsColumns } from "../../deposit";

import { prettyDate, prettyDateTime } from "~/lib/date";
import { T, useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";

import { Loan, LoanWithDeposits } from "../data";

export const useBriefLoanColumns: (
  props?: GetLoanColumnProps,
) => Column<Loan>[] = (props = {}) => {
  const { _ } = useFluent();

  return [
    {
      header: "Application Date",
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: "Name of loan",
      accessor: "name",
      format: OrBlankComponent(),
    },

    {
      header: "Monthly loan",
      accessor: "monthly",
      format: BooleanIndicator(),
    },
    {
      header: "Amount paid monthly",
      accessor: "monthly_amount",
      format: (amount, row) =>
        prettyPrice(amount, {
          currency: row.currency.toUpperCase(),
          decimals: 0,
        }),
      numeral: true,
      details: "present",
    },
  ];
};

export const useLoanColumns: (
  props?: GetLoanColumnProps,
) => Column<LoanWithDeposits>[] = (
  props = {},
  details = false,
) => {
  const { _ } = useFluent();

  return [
    {
      header: "Application Date",
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: "Name of loan",
      accessor: "name",
      format: OrBlankComponent(),
    },
    {
      header: "Repayment date",
      accessor: "deadline",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: "Paid / Total amount",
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
      header: "Monthly loan",
      accessor: "monthly",
      format: BooleanIndicator(),
    },
    {
      header: "Amount paid monthly",
      accessor: "monthly_amount",
      format: (amount, row) =>
        row.monthly
          ? prettyPrice(amount, {
            currency: row.currency.toUpperCase(),
            decimals: 0,
          })
          : "",
      numeral: true,
      details: "present",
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
                  <Icons.Pass /> Approved
                </>
              )
              : (
                <>
                  <Icons.Fail /> Declined
                </>
              )}
          </div>
        );
      },
    },
    ...(details
      ? [
        {
          header: _("error-message"),
          accessor: "message",
          columnClassName: "red",
          format: OrBlankComponent(),
          details: "present",
        },
      ] as const
      : []),
  ];
};

interface GetLoanColumnProps {
  profile?: boolean;
  details?: boolean;
}

interface LoanProps extends GetLoanColumnProps {
  loan: LoanWithDeposits;
}

export const LoanPage = (
  { loan, ...props }: LoanProps,
) => {
  const disabled = loan.confirmed === true;
  const loanColumns = useLoanColumns();
  const balancedDepositsColumns = useBalancedDepositsColumns();

  const { last_date, groups, total_balance } = groupDeposits(loan);

  console.log("data", loan.deposits);

  console.table({ last_date, groups, total_balance });

  return (
    <>
      <div style={{ maxWidth: 600 }}>
        <T id="view-loan">
          <h1>View Loan</h1>
        </T>
        <Spacer />
        <Card
          actions={
            <Stack direction="row" gap={8}>
              {loan.confirmed
                ? (
                  <Button
                    to={`/member/loans/${loan.id}/pay`}
                    prefix={<Icons.Pass />}
                  >
                    Pay
                  </Button>
                )
                : null}
              <T id="edit">
                <Button
                  to={`/member/loans/${loan.id}/edit`}
                  prefix={<Icons.Edit />}
                  disabled={disabled}
                >
                  Edit
                </Button>
              </T>

              <T id="delete">
                <Button
                  to={`/member/loans/${loan.id}/delete`}
                  prefix={<Icons.Delete />}
                  disabled={disabled}
                  color="error"
                  variant="inline"
                >
                  Delete
                </Button>
              </T>
            </Stack>
          }
        >
          <Keyset
            row={loan}
            columns={loanColumns}
          />
          {loan.monthly && loan.confirmed === true && !loan.paid
            ? (
              <>
                <Spacer />
                <Stack column gap={0}>
                  <Description title="Amount to pay this month">
                    {prettyPrice(loan.monthly_amount!, {
                      currency: loan.currency.toUpperCase(),
                    })}
                  </Description>
                  <Description title="Pay before">
                    {prettyDate(last_date.toDate())}
                  </Description>
                  <Description
                    title="Balance"
                    tooltip="Includes fines and overpay"
                  >
                    {prettyPrice(total_balance, {
                      currency: loan.currency.toUpperCase(),
                    })}
                  </Description>
                </Stack>
              </>
            )
            : null}
        </Card>

        <style>{`.red {color: var(--error-color);}`}</style>
      </div>
      {loan.monthly
        ? (
          <div style={{ maxWidth: 1300 }}>
            <Spacer />
            <h3>Deposit history</h3>
            <Table
              rows={groups}
              columns={balancedDepositsColumns}
            />
            <Spacer block={10} />
          </div>
        )
        : null}
    </>
  );
};

export const ViewBriefLoan = ({ loan }: { loan: LoanWithDeposits }) => {
  const briefLoanColumns = useBriefLoanColumns();
  const { last_date, total_balance } = groupDeposits(loan);

  return (
    <Card title="Loan details">
      <Keyset
        row={loan}
        columns={briefLoanColumns}
      />
      <Spacer />
      {loan.monthly
        ? (
          <>
            <Spacer />
            <Stack column gap={0}>
              <Description title="Amount to pay this month">
                {prettyPrice(loan.monthly_amount!, {
                  currency: loan.currency.toUpperCase(),
                })}
              </Description>
              <Description title="Pay before">
                {prettyDate(last_date.toDate())}
              </Description>
              <Description title="Outstanding balance">
                {prettyPrice(total_balance, {
                  currency: loan.currency.toUpperCase(),
                })}
              </Description>
            </Stack>
          </>
        )
        : null}
    </Card>
  );
};
