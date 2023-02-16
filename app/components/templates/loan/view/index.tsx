import { prettyPrice } from "written";

import BooleanIndicator, {
  BooleanIndicatorComponent,
} from "~/components/atoms/boolean-indicator";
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

import { Loan, LoanWithDeposits, LoanWithInitiatorAndDeposits } from "../data";
import { Link } from "@remix-run/react";

export const useBriefLoanColumns: (
  props?: GetLoanColumnProps,
) => Column<Loan>[] = (props = {}) => {
  const { _ } = useFluent();

  return [
    {
      header: _("application-date"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("name-of-loan"),
      accessor: "name",
      format: OrBlankComponent(),
    },

    {
      header: _("monthly-loan"),
      accessor: "monthly",
      format: BooleanIndicator(),
    },
    {
      header: _("amount-paid-monthly"),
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
  { details = false } = {},
) => {
  const { _ } = useFluent();

  return [
    {
      header: _("name-of-loan"),
      accessor: "name",
      format: OrBlankComponent(),
    },
    {
      header: _("application-date"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("repayment-date"),
      accessor: "deadline",
      format: (date) => prettyDate(new Date(date)),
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
      header: _("monthly-loan"),
      accessor: "monthly",
      format: (value: any) => <BooleanIndicatorComponent value={value} />,
    },
    {
      header: _("amount-paid-monthly"),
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
    {
      header: _("fully-paid"),
      accessor: "paid",
      format: (value: any) => <BooleanIndicatorComponent value={value} />,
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

interface GetLoaderColumnProps {
  showStatus?: boolean;
  details?: boolean;
  calcPaid?: boolean;
  showFullyPaid?: boolean;
}

export const useLeaderLoanColumns: (
  props?: GetLoaderColumnProps,
) => Column<LoanWithDeposits>[] = (
  {
    details = false,
    showStatus = true,
    calcPaid = true,
    showFullyPaid = true,
  } = {},
) => {
  const { _ } = useFluent();

  return [
    {
      header: _("member"),
      accessor: "initiator",
      format: (initiator: LoanWithInitiatorAndDeposits["initiator"]) => {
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
      header: _("name-of-loan"),
      accessor: "name",
      format: OrBlankComponent(),
    },
    {
      header: _("application-date"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("repayment-date"),
      accessor: "deadline",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: calcPaid ? _("paid-over-total-amount") : _("amount"),
      accessor: "paid",
      numeral: true,
      getValue: (row: LoanWithDeposits) => {
        if (calcPaid === false) {
          return prettyPrice(row.amount, { currency: "", decimals: 0 });
        }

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
      header: _("monthly-loan"),
      accessor: "monthly",
      format: (value: any) => <BooleanIndicatorComponent value={value} />,
    },
    {
      header: _("amount-paid-monthly"),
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
    ...(showStatus
      ? [
        {
          header: _("status"),
          accessor: "confirmed",
          format: (value: boolean, row: any) => {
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
      ]
      : []),
    ...(showFullyPaid
      ? [
        {
          header: _("fully-paid"),
          accessor: "paid",
          format: (value: any) => <BooleanIndicatorComponent value={value} />,
        },
      ]
      : []),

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
    {
      header: "actions",
      accessor: "actions",
      details: false,
      getValue: (row) => {
        return (
          <Stack>
            <T id="edit">
              <Button
                size="small"
                to={`/leader/loans/${row.id}/edit`}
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
};

interface GetLoanColumnProps {
  profile?: boolean;
  details?: boolean;
}

interface LoanProps extends GetLoanColumnProps {
  loan: LoanWithDeposits;
  leader?: boolean;
}

export const LoanPage = (
  { loan, leader = false, ...props }: LoanProps,
) => {
  const { _ } = useFluent();
  const disabled = loan.confirmed === true;
  const loanColumns = leader
    ? useLeaderLoanColumns({ details: true })
    : useLoanColumns({ details: true });
  const balancedDepositsColumns = useBalancedDepositsColumns();

  const to = leader ? "leader" : "member";

  const { last_date, groups, total_balance } = groupDeposits(loan);

  const delete_component = (
    <T id="delete">
      <Button
        to={`/${to}/loans/${loan.id}/delete`}
        prefix={<Icons.Delete />}
        disabled={disabled}
        color="error"
        variant="inline"
      >
        Delete
      </Button>
    </T>
  );

  return (
    <>
      <div style={{ maxWidth: 600 }}>
        <T id="view-loan">
          <h1>View Loan</h1>
        </T>
        <Spacer />
        <Card
          actions={
            <Stack
              direction="column"
              gap={8}
              wrap={true}
              style={{ width: "100%" }}
            >
              {leader !== true
                ? (
                  <Stack direction="row" gap={8} wrap={true}>
                    <>
                      {loan.confirmed
                        ? (
                          <T id="pay">
                            <Button
                              to={`/member/loans/${loan.id}/pay`}
                              prefix={<Icons.Pass />}
                            >
                              Pay
                            </Button>
                          </T>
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
                      {delete_component}
                    </>
                  </Stack>
                )
                : (
                  <>
                    <Stack direction="row" gap={8} wrap={true}>
                      <T
                        id="mark-as-paid"
                        vars={{ paid: loan.paid ? "paid" : "not-paid" }}
                      >
                        <Button
                          to={`/leader/loans/${loan.id}/edit/paid`}
                          prefix={loan.paid ? <Icons.Fail /> : <Icons.Pass />}
                          disabled={loan.confirmed === false}
                        >
                          {loan.paid
                            ? "Mark as Not Fully Paid"
                            : "Mark as Fully Paid"}
                        </Button>
                      </T>
                    </Stack>
                    <Stack direction="row" gap={8} wrap={true}>
                      <T id="approve">
                        <Button
                          to={`/leader/loans/${loan.id}/edit/approve`}
                          prefix={<Icons.TickInline />}
                          disabled={loan.confirmed === true || loan.paid}
                        >
                          Approve
                        </Button>
                      </T>
                      <T id="reject">
                        <Button
                          to={`/leader/loans/${loan.id}/edit/reject`}
                          prefix={<Icons.CrossInline />}
                          disabled={loan.confirmed === false || loan.paid}
                          variant="inline"
                        >
                          Reject
                        </Button>
                      </T>
                      {delete_component}
                    </Stack>
                  </>
                )}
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
                  <Description title={_("amount-to-pay-this-month")}>
                    {prettyPrice(loan.monthly_amount!, {
                      currency: loan.currency.toUpperCase(),
                    })}
                  </Description>
                  <Description title={_("pay-before")}>
                    {prettyDate(last_date.toDate())}
                  </Description>
                  <Description
                    title={_("balance")}
                    tooltip={_("balance-text")}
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
            <T id="deposit-history">
              <h3>Deposit history</h3>
            </T>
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
  const { _ } = useFluent();
  const briefLoanColumns = useBriefLoanColumns();
  const { last_date, total_balance } = groupDeposits(loan);

  return (
    <Card title={_("loan-details")}>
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
              <Description title={_("amount-to-pay-this-month")}>
                {prettyPrice(loan.monthly_amount!, {
                  currency: loan.currency.toUpperCase(),
                })}
              </Description>
              <Description title={_("pay-before")}>
                {prettyDate(last_date.toDate())}
              </Description>
              <Description title={_("outstanding-balance")}>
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
