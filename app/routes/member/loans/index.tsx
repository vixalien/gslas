import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { GroupedLoan, Loan, LoansDash } from "~/components/templates/loan";

import { getAuthenticatedUser, supabase } from "~/lib/supabase";

const Loans = () => {
  const data = useLoaderData<LoaderData>();

  return <LoansDash {...data} />;
};

export default Loans;

interface LoaderData {
  pending: Loan[];
  declined: Loan[];
  grouped_loans: GroupedLoan[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<Loan>("loan")
    .select("*")
    .not("confirmed", "is", true)
    .eq("deleted", false)
    .eq("initiator_id", user.id)
    .or("reviewed.eq.false,confirmed.eq.false");

  const { data: grouped_loans, error: rpc_error } = await supabase
    .rpc("loans_by_month", {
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
    grouped_loans,
  };
};
