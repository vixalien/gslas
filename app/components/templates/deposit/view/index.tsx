import { Link, Outlet } from "@remix-run/react";
import { prettyPrice } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import { Column } from "~/components/organisms/table";
import { prettyDateTime } from "~/lib/date";
import { T, useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";
import { useMethodMap } from "../../contribution";
import { DepositWithInitiatorAndLoan } from "../data";

interface DepositColumns {
  status?: boolean;
}

interface ViewDepositColumns extends DepositColumns {
  error_message?: boolean;
}

export const useViewDepositColumns = (
  { status = true, error_message = true }: ViewDepositColumns = {},
) => {
  const methodMap = useMethodMap();
  const { _ } = useFluent();

  const columns: Column<DepositWithInitiatorAndLoan>[] = [
    {
      header: "Member",
      accessor: "initiator",
      format: (initiator: DepositWithInitiatorAndLoan["initiator"]) => {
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
      header: "Loan",
      accessor: "loan",
      format: (loan: DepositWithInitiatorAndLoan["loan"]) => {
        return (
          <Link
            className="text link-text"
            to={`/leader/loans/${loan.id}/edit`}
          >
            {loan.name}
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
      header: _("contribution-method"),
      accessor: "method",
      format: (method) => methodMap.get(method) ?? "Unknown",
    },
    {
      header: "tx-number",
      accessor: "tx",
      format: OrBlankComponent(),
    },
    {
      header: "details",
      accessor: "reason",
      format: OrBlankComponent(),
    },
    ...(status
      ? [
        {
          header: "Status",
          accessor: "confirmed",
          format: (value, row) => {
            if (row.confirmed === null) return "Not yet reviewed";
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
        } as Column<DepositWithInitiatorAndLoan>,
      ]
      : []),
    ...(error_message
      ? [{
        header: "error-message",
        accessor: "message",
        columnClassName: "red",
        format: OrBlankComponent(),
      }]
      : []),
  ];
  return columns;
};

export const useDepositColumns = ({ status = true }: DepositColumns = {}) => {
  const columns: Column<DepositWithInitiatorAndLoan>[] = [
    {
      header: "Member",
      accessor: "initiator",
      format: (initiator: DepositWithInitiatorAndLoan["initiator"]) => {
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
      header: "Loan",
      accessor: "loan",
      format: (loan: DepositWithInitiatorAndLoan["loan"]) => {
        return (
          <Link
            className="text link-text"
            to={`/leader/loans/${loan.id}/edit`}
          >
            {loan.name}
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
    ...(status
      ? [
        {
          header: "Status",
          accessor: "confirmed",
          format: (value, row) => {
            if (row.confirmed === null) return "Not yet reviewed";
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
        } as Column<DepositWithInitiatorAndLoan>,
      ]
      : []),
    {
      header: "actions",
      accessor: "actions",
      getValue: (row) => {
        return (
          <Stack>
            <Button
              size="small"
              to={`/leader/deposits/${row.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Button>
          </Stack>
        );
      },
    },
  ];
  return columns;
};

export const DepositPage = (
  { deposit, leader = false }: {
    deposit: DepositWithInitiatorAndLoan;
    leader?: boolean;
  },
) => {
  const depositColumns = useViewDepositColumns({
    error_message: deposit.confirmed === false,
  });
  const disabled = deposit.confirmed === true;
  const to = leader ? "leader" : "member";

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="view-deposit">
        <h1>View Deposit</h1>
      </T>
      <Spacer />
      <Card
        actions={
          <Stack direction="row" gap={8}>
            {leader !== true
              ? (
                <T id="edit">
                  <Button
                    to={`/member/deposits/${deposit.id}/edit`}
                    prefix={<Icons.Edit />}
                    disabled={disabled}
                  >
                    Edit
                  </Button>
                </T>
              )
              : (
                <>
                  <Button
                    to={`/leader/deposits/${deposit.id}/edit/approve`}
                    prefix={<Icons.TickInline />}
                    disabled={deposit.confirmed === true}
                  >
                    Approve
                  </Button>
                  <Button
                    to={`/leader/deposits/${deposit.id}/edit/reject`}
                    prefix={<Icons.CrossInline />}
                    disabled={deposit.confirmed === false}
                    variant="inline"
                  >
                    Reject
                  </Button>
                </>
              )}
            <T id="delete">
              <Button
                to={`/${to}/deposits/${deposit.id}/delete`}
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
          row={deposit}
          columns={depositColumns}
        />
      </Card>
      <style>{`.red {color: var(--error-color);}`}</style>
      <Outlet />
    </div>
  );
};
