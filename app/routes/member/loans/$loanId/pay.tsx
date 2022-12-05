import dayjs, { Dayjs } from "dayjs";
import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Spacer from "~/components/atoms/spacer";
import Description, { Keyset } from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import {
  Deposit,
  depositSchema,
  EditDeposit,
  groupDeposits,
} from "~/components/templates/deposit";
import {
  Loan,
  LoanPage,
  loanSchema,
  LoanWithDeposits,
  useBriefLoanColumns,
  ViewBriefLoan,
} from "~/components/templates/loan";

import { getAuthenticatedUser, supabase, supabaseClient } from "~/lib/supabase";
import { parseNumber, prettyPrice } from "written";
import Stack from "~/components/atoms/stack";
import { prettyDate } from "~/lib/date";
import { getFormObject, normalizeErrors } from "~/lib/data";

interface Data {
  loan: LoanWithDeposits;
}

export const ViewLoan = () => {
  const loan = useLoaderData<LoanWithDeposits>();

  return (
    <div style={{ maxWidth: 600 }}>
      <>
        <h1>Pay for loan</h1>
        <Spacer />
        <ViewBriefLoan loan={loan} />
      </>
      <Spacer />
      <EditDeposit />
    </div>
  );
};

const notFound = new Response("Not Found", {
  status: 404,
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("loan")
    .select("*,deposits:deposit (id,amount,created_at)")
    .eq("deposit.confirmed" as any, true)
    .eq("deleted", false)
    .eq("id", params.loanId)
    .eq("initiator_id", user.id)
    .eq("confirmed", true);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId || Number.isNaN(Number(params.loanId))) {
    throw notFound;
  }

  const values = await getFormObject(request);

  try {
    const loan = depositSchema.parse(values);
    const { data, error } = await supabase
      .from("deposit")
      .insert({
        loan_id: Number(params.loanId),
        initiator_id: user.id,
        ...loan,
      });

    console.log("errors", error);
    if (error) throw error;
    return redirect(`/member/loans/${params.loanId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Loan>(errors),
      values,
    });
  }
};

export default ViewLoan;
