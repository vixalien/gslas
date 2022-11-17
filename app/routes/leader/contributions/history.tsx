import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useCallback, useState } from "react";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Select from "~/components/molecules/select";
import Table from "~/components/organisms/table";
import { Contribution } from "~/components/templates/contribution";
import { T } from "~/lib/l10n";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";

import { getColumns, IContribution } from ".";

const ContributionHistory = () => {
  const contributions = useLoaderData<IContribution[] | null>();

  const contributionMembers = contributions?.map(e => e.initiator) as IContribution["initiator"][] ?? [];

  const [members, setMembers] = useState<string[] | "all">("all");

  const memberFilter = useCallback((rows: IContribution[]) => {
    if (members === "all") return rows;
    return rows.filter(e => members.includes(e.initiator_id));
  }, [members])

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="contributions" vars={{ capitalization: "uppercase" }}>
          <h1>Contributions</h1>
        </T>

        <Spacer y={0.5} />

        <Table
          columns={getColumns()}
          rows={contributions ?? [] as any}
          filters={[memberFilter]}
        >
          <Stack>
            <Select
              options={[
                { text: "All", value: "all" },
                ...contributionMembers.map(e => ({ text: e.names, value: e.id }))
              ]}
              multiple={true}
            />
          </Stack>
        </Table>
      </Stack>
    </Stack>
  );
};

export default ContributionHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<IContribution>("contribution")
    .select("*,initiator:initiator_id(id,names,terminated)")
    .eq("group_id", user.group_id)
    .eq("deleted", false);

  if (error) throw error;

  return data;
};
