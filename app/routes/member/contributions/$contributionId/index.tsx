import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { ContributionPage } from "~/components/templates/contribution";

import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";

export const ViewContribution = () => {
  const contribution = useLoaderData<Contribution>();

  return <ContributionPage contribution={contribution} />;
};

type Contribution = Tables["contribution"]["Row"];

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("id", params.contributionId)
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export default ViewContribution;
