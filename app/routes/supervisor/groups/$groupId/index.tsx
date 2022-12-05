import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { GroupWithMembers } from "~/components/templates/group";
import { groupFields, GroupPage } from "~/components/templates/group";

import { supabase } from "~/lib/supabase";

const GroupView = () => {
  const data = useLoaderData<LoaderData>();

  return <GroupPage group={data.group} />;
};

export default GroupView;

interface LoaderData {
  group: GroupWithMembers;
}

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.groupId;
  const { data, error } = await supabase
    .from("group")
    .select(groupFields.join(",") + `,members:member!group_id(*)`)
    .eq("id", id)
    .eq("terminated", false)
    .eq("member.terminated", false);

  if (error) throw error;
  const group = data[0];
  if (!group) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { group } as LoaderData;
};
