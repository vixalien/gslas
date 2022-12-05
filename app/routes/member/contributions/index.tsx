import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import {
  Contribution,
  ContributionsPage,
  GroupedContribution,
} from "~/components/templates/contribution";

import { getAuthenticatedUser, supabase, supabaseClient } from "~/lib/supabase";

export const Contributions = () => {
  const data = useLoaderData<
    LoaderData
  >();

  return <ContributionsPage {...data} />;
};

export default Contributions;

interface LoaderData {
  pending: Contribution[];
  declined: Contribution[];
  grouped_contributions: GroupedContribution[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("contribution")
    .select("*")
    .not("confirmed", "is", true)
    .eq("deleted", false)
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped_contributions, error: rpc_error } = await supabase
    .rpc("contributions_by_month", {
      date: new Date().toISOString(),
      iid: user.id,
    });

  if (error || rpc_error) throw error || rpc_error;

  const pending = data?.filter((c) => !c.reviewed);
  const declined = data?.filter((c) =>
    c.confirmed === false &&
    c.reviewed === true
  );

  return {
    pending,
    declined,
    grouped_contributions,
  };
};
