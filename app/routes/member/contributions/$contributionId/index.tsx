import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";

import {
  Contribution,
  ContributionPage,
} from "~/components/templates/contribution";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const ViewContribution = () => {
  const contribution = useLoaderData<Contribution>();

  return <ContributionPage contribution={contribution} />;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("contribution")
    .select("*")
    .not("confirmed", "is", true)
    .eq("deleted", false)
    .eq("id", parseNumber(params.contributionId))
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export default ViewContribution;
