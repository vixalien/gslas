import { ActionFunction, json, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";

import { LoanPage, LoanWithDeposits } from "~/components/templates/loan";
import { T } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const ViewLoan = () => {
  const loan = useLoaderData<LoanWithDeposits>();

  return (
    <>
      <Stack>
        <T id="all-loans">
          <Button
            to="/leader/loans"
            size="small"
            variant="inline"
            prefix={<Icons.LeftArrow />}
          >
            All loans
          </Button>
        </T>
      </Stack>
      <Spacer />
      <LoanPage loan={loan} leader={true} />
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

  if (!params.loanId || Number.isNaN(Number(params.loanId))) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("loan")
    // also get the group_id based on initiator_id
    .select(
      "*,initiator:initiator_id(id,names,terminated),deposits:deposit (id,amount,created_at),member:initiator_id(group_id)",
    )
    .eq("deleted", false)
    .eq("id", parseNumber(params.loanId))
    .eq("member.group_id" as any, user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async () => {
};

export default ViewLoan;
