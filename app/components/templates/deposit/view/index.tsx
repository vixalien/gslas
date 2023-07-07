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
      header: _("member"),
      accessor: "initiator",
      format: (initiator: DepositWithInitiatorAndLoan["initiator"]) => {
        if (!initiator) return;
        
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
      header: _("loan"),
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
      header: _("time"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("amount"),
      accessor: "amount",
      format: (amount, row) => prettyPrice(amount, ""),
      numeral: true,
    },
    {
      header: _("contribution-method"),
      accessor: "method",
      format: (method) => methodMap.get(method) ?? "Unknown",
    },
    {
      header: _("tx-number"),
      accessor: "tx",
      format: OrBlankComponent(),
    },
    {
      header: _("details"),
      accessor: "reason",
      format: OrBlankComponent(),
    },
    ...(status
      ? [
        {
          header: _("status"),
          accessor: "confirmed",
          format: (value, row) => {
            if (!row.confirmed === null) return _("not-yet-reviewed");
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
      ] as Column<DepositWithInitiatorAndLoan>[]
      : []),
    ...(error_message
      ? [{
        header: _("error-message"),
        accessor: "message",
        columnClassName: "red",
        format: OrBlankComponent(),
      }]
      : []),
  ];
  return columns;
};

export const useDepositColumns = ({ status = true }: DepositColumns = {}) => {
  const { _ } = useFluent();

  const columns: Column<DepositWithInitiatorAndLoan>[] = [
    {
      header: _("member"),
      accessor: "initiator",
      format: (initiator: DepositWithInitiatorAndLoan["initiator"]) => {
        if (!initiator) return;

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
      header: _("loan"),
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
      header: _("time"),
      accessor: "created_at",
      format: (date) => prettyDateTime(new Date(date)),
    },
    {
      header: _("amount"),
      accessor: "amount",
      format: (amount, row) => prettyPrice(amount, ""),
      numeral: true,
    },
    ...(status
      ? [
        {
          header: _("status"),
          accessor: "confirmed",
          format: (value, row) => {
            if (!row.confirmed === null) return _("not-yet-reviewed");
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
        } as Column<DepositWithInitiatorAndLoan>,
      ]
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
                to={`/leader/deposits/${row.id}/edit`}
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
                  <T id="approve">
                    <Button
                      to={`/leader/deposits/${deposit.id}/edit/approve`}
                      prefix={<Icons.TickInline />}
                      disabled={deposit.confirmed === true}
                    >
                      Approve
                    </Button>
                  </T>
                  <T id="reject">
                    <Button
                      to={`/leader/deposits/${deposit.id}/edit/reject`}
                      prefix={<Icons.CrossInline />}
                      disabled={deposit.confirmed === false}
                      variant="inline"
                    >
                      Reject
                    </Button>
                  </T>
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
