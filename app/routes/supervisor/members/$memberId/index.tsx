import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import {
  DashboardCardsData,
  getDashboardData,
  MemberPage,
  MemberWithData,
  memberWithDataSelect,
} from "~/components/templates/member";

import { supabaseClient } from "~/lib/supabase";

const MemberView = () => {
  const data = useLoaderData<LoaderData>();

  return (
    <MemberPage
      {...data}
    />
  );
};

export default MemberView;

interface LoaderData extends DashboardCardsData {
  member: MemberWithData;
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const id = params.memberId;
  const { supabase } = supabaseClient(request);

  const { data, error } = await supabase
    .from("member")
    .select(memberWithDataSelect)
    .eq("id", id);

  if (error) {
    throw error;
  }
  const member = data[0];
  if (!member) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  const dash_data = await getDashboardData(supabase, id);

  return {
    member,
    ...dash_data,
  } as LoaderData;
};
