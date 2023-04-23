import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { GroupWithMembers } from "~/components/templates/group";
import { GroupPage } from "~/components/templates/group";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const GroupView = () => {
  const data = useLoaderData<LoaderData>();

  return <GroupPage group={data.group} showMembers={false} settings={true} />;
};

export default GroupView;

interface LoaderData {
  group: GroupWithMembers;
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("group")
    .select(`*`)
    .eq("id", user.group_id)
    .eq("terminated", false)
    .limit(1)
    .order("id");

  if (error) throw error;

  const group = data[0];

  if (!group) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  return {
    group: {
      ...group,
      members: [],
    },
  } as LoaderData;
};
