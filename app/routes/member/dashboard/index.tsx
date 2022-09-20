import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyPrice } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { StatusCards } from "~/components/organisms/card";
import { Contribution } from "~/components/templates/contribution";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";
import { GroupedContribution } from "../contributions";

const MemberDashboard = () => {
  const { contributions } = useLoaderData<LoaderData>();

  const current_month = contributions.grouped.find(({ created_month }) => {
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
        column
        wrap
      >
        <h1>Dashboard</h1>
        <Spacer x={0.5} />
      </Stack>
      <Description title="Contributions">
        <p>Data about your contributions</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/member/contributions"
            size="small"
            prefix={<Icons.Show />}
          >
            View Contributions
          </Button>
          <Button
            to="/member/contributions/new"
            prefix={<Icons.PlusInline />}
            variant="inline"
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
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: (contributions.declined?.length ?? 0).toString(),
            subtitle: "Declined contributions",
          },
          {
            title: (contributions.pending?.length ?? 0).toString(),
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
    </Stack>
  );
};

export default MemberDashboard;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped, error: rpc_error } = await supabase
    .rpc("contributions_by_month", {
      date: new Date().toISOString(),
      iid: user.id,
    });

  console.table(rpc_error);
  if (error || rpc_error) throw error || rpc_error;

  const pending = data?.filter((c) => !c.reviewed);
  const declined = data?.filter((c) => c.confirmed === false);

  return {
    contributions: {
      pending,
      declined,
      grouped,
    },
  };
};

interface LoaderData {
  contributions: {
    pending: Contribution[];
    declined: Contribution[];
    grouped: GroupedContribution[];
  };
}
