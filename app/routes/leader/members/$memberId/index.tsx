import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import type { MemberWithGroup } from "~/components/templates/member";
import { MemberPage, memberSelect } from "~/components/templates/member";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const MemberView = () => {
  const data = useLoaderData<LoaderData>();

  return <MemberPage member={data.member} leader={true} />;
};

export default MemberView;

interface LoaderData {
  member: MemberWithGroup;
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);
  const id = params.memberId;

  const { data, error } = await supabase
    .from("member")
    .select(memberSelect)
    .eq("id", id)
    .eq("group_id", user.group_id);

  if (error) throw error;
  const member = data[0];
  if (!member) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { member } as LoaderData;
};
