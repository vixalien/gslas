import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Spacer from "~/components/atoms/spacer";
import Table from "~/components/organisms/table";
import {
  Loan,
  LoanActions,
  loanColumns,
} from "~/components/templates/loan";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";

const LoanHistory = () => {
  const loans = useLoaderData<Loan[]>();

  return (
    <div style={{ maxWidth: 1300 }}>
      <h1>Loan History</h1>
      <Spacer />
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={loans}
        sortable={true}
        empty={"No loans yet..."}
        rowActions={LoanActions}
      />
    </div>
  );
};

export default LoanHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const user = await getAuthenticatedUser(request);

  const { data, error } = await supabase
    .from<Loan>("loan")
    .select("*")
    .eq("deleted", false)
    .eq("initiator_id", user.id);

  if (error) throw error;

  return data;
};
