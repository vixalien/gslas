import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { GroupWithMembers } from "~/components/templates/group";
import { GroupPage } from "~/components/templates/group";
import {
  DashboardCardsData,
  getDashboardData,
} from "~/components/templates/member";

import { supabaseClient } from "~/lib/supabase";

const GroupView = () => {
  const data = useLoaderData<LoaderData>();

  return <GroupPage {...data} partner={true} />;
};

export default GroupView;

interface LoaderData extends DashboardCardsData {
  group: GroupWithMembers;
}

export const loader: LoaderFunction = async ({ params, request }) => {
  const { supabase } = supabaseClient(request);
  const id = params.groupId;
  const { data, error } = await supabase
    .from("group")
    .select(`*,members:member!group_id(*)`)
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

  const dash_data = await getDashboardData(supabase, undefined, parseInt(id!));

  console.log("dash datra", dash_data);

  return { group, ...dash_data } as LoaderData;
};
