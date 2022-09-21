import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Card, { StatusCards } from "~/components/organisms/card";
import { Item, Menu } from "~/components/organisms/menu";
import Table from "~/components/organisms/table";

import { getMonthName, prettyDateTime } from "~/lib/date";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";
import { OrBlank } from "~/lib/util/string";

export const ContributionActions = (
  row: Pick<Contribution, "id" | "confirmed">,
) => {
  return (
    <Menu>
      <Item
        to={`/member/contributions/${row.id}`}
        prefix={<Icons.Show />}
      >
        View
      </Item>
      {!row.confirmed
        ? (
          <>
            <Item
              to={`/member/contributions/${row.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Item>
            <Item
              to={`/member/contributions/${row.id}/delete`}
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

const Contributions = () => {
  const { _ } = useFluent();
  const { pending, declined, grouped_contributions } = useLoaderData<
    LoaderData
  >();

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
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="contributions">
          <h1>Contributions</h1>
        </T>
        <Spacer y={0.5} />
        <Stack direction="row" gap={8}>
          <Button
            to="/member/contributions/new"
            prefix={<Icons.PlusInline />}
            size="small"
          >
            Contribute
          </Button>
          <Button
            to="/member/contributions/history"
            prefix={<Icons.Calendar />}
            variant="inline"
            size="small"
          >
            History
          </Button>
        </Stack>
        <Spacer x={0.25} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: (declined?.length ?? 0).toString(),
            subtitle: "Declined contributions",
          },
          {
            title: (pending?.length ?? 0).toString(),
            subtitle: "Pending contributions",
          },
          {
            title: (current_month?.contributions_number ?? 0).toString(),
            subtitle: "Contributions this month",
          },
          {
            title: current_month?.total_amount
              ? prettyPrice(current_month?.total_amount, {
                decimals: 0,
                currency: "RWF",
              })
              : "0 RWF",
            subtitle: "Contributed money this month",
          },
        ]}
      />
      <Spacer />
      <h3>Declined contributions</h3>
      <p>
        These are contributions that were reviewed but were declined. Check and
        resolve errors and try again and try again.
      </p>
      {declined?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={[
              {
                header: "Time",
                accessor: "created_at",
                format: (date) => prettyDateTime(new Date(date)),
              },
              {
                header: "Amount",
                accessor: "amount",
                format: (amount, row) =>
                  prettyPrice(amount, row.currency.toUpperCase()),
                numeral: true,
              },
              {
                header: "Details",
                accessor: "reason",
                format: OrBlank(),
              },
              {
                header: "Transaction number",
                accessor: "tx",
                format: OrBlank(),
              },
              {
                header: "Error message",
                accessor: "message",
                columnClassName: "red",
                format: OrBlank(),
              },
            ]}
            rows={declined}
            rowActions={ContributionActions}
          >
            <style>{`.red {color: var(--error-color);}`}</style>
          </Table>
        )
        : (
          <Card>
            No declined contributions
          </Card>
        )}
      <Spacer />
      <h3>Pending contributions</h3>
      <p>
        These are contributions that haven't been confirmed yet
      </p>
      {pending?.length > 0
        ? (
          <Table
            keyColumn="id"
            columns={[
              {
                header: "Time",
                accessor: "created_at",
                format: (date) => prettyDateTime(new Date(date)),
              },
              {
                header: "Amount",
                accessor: "amount",
                format: (amount, row) =>
                  prettyPrice(amount, row.currency.toUpperCase()),
                numeral: true,
              },
              {
                header: "Details",
                accessor: "reason",
                format: OrBlank(),
              },
              {
                header: "Transaction number",
                accessor: "tx",
                format: OrBlank(),
              },
            ]}
            rows={pending}
            rowActions={ContributionActions}
          />
        )
        : (
          <Card>
            No pending contributions
          </Card>
        )}

      <Spacer />
      <h3>Contributions summary</h3>
      <p>
        Your past contributions for this year grouped by month
      </p>
      <Table
        keyColumn="created_month"
        columns={[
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
        ]}
        rows={grouped_contributions}
      >
      </Table>
      <Spacer block={0.5} />
    </Stack>
  );
};

export default Contributions;

export interface GroupedContribution {
  created_month: string | null;
  total_amount: number | null;
  contributions_number: number | null;
}

interface LoaderData {
  pending: Contribution[];
  declined: Contribution[];
  grouped_contributions: GroupedContribution[];
}

type Contribution = Tables["contribution"]["Row"];

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped_contributions, error: rpc_error } = await supabase
    .rpc("contributions_by_month", {
      date: new Date().toISOString(),
      iid: user.id,
    });

  if (error || rpc_error) throw error || rpc_error;

  const pending = data?.filter((c) => !c.reviewed);
  const declined = data?.filter((c) => c.confirmed === false);

  return {
    pending,
    declined,
    grouped_contributions,
  };
};
