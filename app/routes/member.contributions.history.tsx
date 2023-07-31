import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Spacer from "~/components/atoms/spacer";
import Table from "~/components/organisms/table";
import {
  Contribution,
  ContributionActions,
  useContributionColumns,
} from "~/components/templates/contribution";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const ContributionHistory = () => {
  const contributions = useLoaderData<Contribution[]>();
  const contributionColumns = useContributionColumns();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 1300 }}>
      <T id="contribution-history">
        <h1>Contribution History</h1>
      </T>
      <Spacer />
      <Table
        keyColumn="id"
        columns={contributionColumns}
        rows={contributions}
        sortable={true}
        rowActions={ContributionActions}
        empty={_("table-empty")}
      />
    </div>
  );
};

export default ContributionHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("contribution")
    .select("*")
    .eq("deleted", false)
    .eq("initiator_id", user.id);

  if (error) throw error;

  return data;
};
