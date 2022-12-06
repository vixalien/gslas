import { ActionFunction, json, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";

import {
  Contribution,
  ContributionPage,
} from "~/components/templates/contribution";
import { T } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient, Tables } from "~/lib/supabase";

export const ViewContribution = () => {
  const contribution = useLoaderData<Contribution>();

  return (
    <>
      <Stack>
        <T id="all-contributions">
          <Button
            to="/leader/contributions"
            size="small"
            variant="inline"
            prefix={<Icons.LeftArrow />}
          >
            All contributions
          </Button>
        </T>
      </Stack>
      <Spacer />
      <ContributionPage contribution={contribution} leader={true} />
      <Spacer />
      <Outlet />
    </>
  );
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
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
    .eq("deleted", false)
    .eq("id", parseNumber(params.contributionId))
    .eq("group_id", user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async () => {
};

export default ViewContribution;
