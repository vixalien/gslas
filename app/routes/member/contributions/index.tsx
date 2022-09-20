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
import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";

const OrBlank = (blank_message = "(Blank)") => (data: any) => {
  return data || blank_message;
};

const Contributions = () => {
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
        <h1>Contributions</h1>
        <Spacer y={0.5} />
        <Button
          to="/member/contributions/new"
          prefix={<Icons.PlusInline />}
          size="small"
        >
          Contribute
        </Button>
        <Spacer x={0.25} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: "120,000 RWF",
            subtitle: "Account balance",
          },
          {
            title: current_month?.total_amount
              ? prettyPrice(current_month?.total_amount, {
                decimals: 0,
                currency: "RWF",
              })
              : "0 RWF",
            subtitle: "Contributions this month",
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
            rowActions={(row) => {
              return (
                <Menu>
                  <Item to={`/member/contributions/${row.id}`}>View</Item>
                </Menu>
              );
            }}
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
            rowActions={(row) => {
              return (
                <Menu>
                  <Item to={`/member/contributions/${row.id}`}>View</Item>
                </Menu>
              );
            }}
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
      <Card>
        <Button size="small">See all contribution history</Button>
      </Card>
    </Stack>
  );
};

export default Contributions;

interface GroupedContribution {
  created_month: string | null;
  total_amount: number | null;
}

interface LoaderData {
  pending: Contribution[];
  declined: Contribution[];
  grouped_contributions: GroupedContribution[];
  // TODO: history: {}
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
    .rpc("contributions_by_month", { date: new Date(), iid: user.id });

  if (error || rpc_error) throw error || rpc_error;

  const pending = data?.filter((c) => !c.reviewed);
  const declined = data?.filter((c) => c.confirmed === false);

  return {
    pending,
    declined,
    grouped_contributions,
  };
};
