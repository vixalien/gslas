import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import {
  MemberWithData,
  memberWithDataSelect,
} from "~/components/templates/member";
import { getDashboardData, MemberPage } from "~/components/templates/member";

import { Functions, supabaseClient } from "~/lib/supabase";

const MemberView = () => {
  const data = useLoaderData<LoaderData>();

  return (
    <MemberPage
      member={data.member}
      loans_data={data.loans_data}
      contributions_data={data.contributions_data}
      average_contributions_data={data.average_contributions_data}
    />
  );
};

export default MemberView;

interface LoaderData {
  member: MemberWithData;
  loans_data?: Functions["get_all_loans"]["Returns"];
  contributions_data?: Functions["get_all_contributions"]["Returns"];
  average_contributions_data?: Functions["average_contributions"]["Returns"][0];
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
