import { ActionFunction, json, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";

import {
  DepositPage,
  DepositWithInitiatorAndLoan,
} from "~/components/templates/deposit";
import { T } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const ViewDeposit = () => {
  const deposit = useLoaderData<DepositWithInitiatorAndLoan>();

  return (
    <>
      <Stack>
        <T id="all-deposits">
          <Button
            to="/leader/deposits"
            size="small"
            variant="inline"
            prefix={<Icons.LeftArrow />}
          >
            All deposits
          </Button>
        </T>
      </Stack>
      <Spacer />
      <DepositPage deposit={deposit} leader={true} />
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

  if (!params.depositId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("deposit")
    .select(
      "*,initiator:initiator_id(id,names,terminated,group_id),loan:loan_id(id,amount,name)",
    )
    .eq("id", parseNumber(params.depositId))
    .eq("initiator.group_id" as any, user.group_id)
    .eq("deleted", false)
    .eq("initiator.terminated" as any, false);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async () => {
};

export default ViewDeposit;
