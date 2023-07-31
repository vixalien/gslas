import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { parseNumber } from "written";

import Spacer from "~/components/atoms/spacer";
import { EditLoan, loanSchema } from "~/components/templates/loan";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient, Tables } from "~/lib/supabase";

const LoanEdit = () => {
  const loaderData = useParsedLoaderData<Loan>();
  const actionData = useParsedActionData<Loan>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="edit-loan">
        <h1>Edit Loan</h1>
      </T>
      <Spacer />
      <EditLoan
        data={actionData.hasValues ? actionData : loaderData}
        button={_("update-loan")}
        submitting={_("submitting-update-loan")}
      />
    </div>
  );
};

type Loan = Tables["loan"]["Row"];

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
    .select("*")
    .eq("deleted", false)
    .eq("id", params.loanId)
    .eq("initiator_id", user.id)
    .not("confirmed", "is", true);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return { values: data[0] };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId) throw notFound;

  const values = await getFormObject(request);

  try {
    const loan = loanSchema.parse(values);
    const { data, error } = await supabase
      .from("loan")
      .update({
        ...loan,
        needs_review: true,
      })
      .not("confirmed", "is", true)
      .eq("deleted", false)
      .eq("id", parseNumber(params.loanId))
      .eq("initiator_id", user.id);

    if (error) throw error;
    return redirect(`/member/loans/${params.loanId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Loan>(errors),
      values,
    });
  }
};

export default LoanEdit;
