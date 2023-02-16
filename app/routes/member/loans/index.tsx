import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import {
  GroupedLoan,
  Loan,
  LoansDash,
  LoanWithDeposits,
} from "~/components/templates/loan";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const Loans = () => {
  const data = useLoaderData<LoaderData>();

  return <LoansDash {...data} />;
};

export default Loans;

interface LoaderData {
  pending: LoanWithDeposits[];
  declined: LoanWithDeposits[];
  grouped_loans: GroupedLoan[];
  outstanding: LoanWithDeposits[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("loan")
    .select("*,deposits:deposit (id,amount,created_at)")
    .eq("deposit.confirmed", true)
    .eq("paid", false)
    .eq("deleted", false)
    .eq("initiator_id", user.id);

  const { data: grouped_loans, error: rpc_error } = await supabase
    .rpc("loans_by_month", {
      date: new Date().toISOString(),
      iid: user.id,
    });

  if (error || rpc_error) throw error || rpc_error;

  const outstanding = data?.filter((c) =>
    c.reviewed === true && c.confirmed === true && c.paid === false
  );
  const pending = data?.filter((c) => !c.reviewed);
  const declined = data?.filter((c) =>
    c.confirmed === false &&
    c.reviewed === true
  );

  return {
    pending: pending as LoanWithDeposits[],
    declined: declined as LoanWithDeposits[],
    grouped_loans: grouped_loans as unknown as GroupedLoan[],
    outstanding: outstanding as LoanWithDeposits[],
  } as LoaderData;
};
