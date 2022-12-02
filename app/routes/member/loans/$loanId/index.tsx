import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { Loan, LoanPage, LoanWithDeposits } from "~/components/templates/loan";

import { getAuthenticatedUser, supabase } from "~/lib/supabase";

export const ViewLoan = () => {
  const loan = useLoaderData<LoanWithDeposits>();

  return <LoanPage loan={loan} />;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.loanId || Number.isNaN(Number(params.loanId))) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Loan>("loan")
    .select("*,deposits:deposit (id,amount,created_at)")
    .eq("deposit.confirmed" as any, true)
    .eq("deleted", false)
    .eq("id", params.loanId)
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export default ViewLoan;
