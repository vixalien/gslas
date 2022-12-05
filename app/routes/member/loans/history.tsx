import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Spacer from "~/components/atoms/spacer";
import Table from "~/components/organisms/table";
import {
  Loan,
  LoanActions,
  LoanWithDeposits,
  useLoanColumns,
} from "~/components/templates/loan";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const LoanHistory = () => {
  const loans = useLoaderData<LoanWithDeposits[]>();
  const loanColumns = useLoanColumns();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 1300 }}>
      <T id="loan-history">
        <h1>Loan History</h1>
      </T>
      <Spacer />
      <Table
        keyColumn="id"
        columns={loanColumns}
        rows={loans}
        sortable={true}
        empty={_("table-empty")}
        rowActions={LoanActions}
      />
    </div>
  );
};

export default LoanHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const { data, error } = await supabase
    .from("loan")
    .select("*,deposits:deposit (id,amount,created_at)")
    .eq("deposit.confirmed" as any, true)
    .eq("deleted", false)
    .eq("initiator_id", user.id);

  if (error) throw error;

  return data;
};
