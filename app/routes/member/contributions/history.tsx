import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Spacer from "~/components/atoms/spacer";
import Table from "~/components/organisms/table";
import { Contribution } from "~/components/templates/contribution";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";
import { ContributionActions } from ".";
import { contributionColumns } from "./$contributionId";

const ContributionHistory = () => {
  const contributions = useLoaderData<Contribution[]>();

  return (
    <div style={{ maxWidth: 1300 }}>
      <h1>Contribution History</h1>
      <Spacer />
      <Table
        keyColumn="id"
        columns={contributionColumns}
        rows={contributions}
        sortable={true}
        empty={"No contributions yet..."}
        rowActions={ContributionActions}
      />
    </div>
  );
};

export default ContributionHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("initiator_id", user.id);

  if (error) throw error;

  return data;
};
