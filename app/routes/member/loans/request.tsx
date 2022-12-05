import { ActionFunction, json, redirect } from "@remix-run/node";
import Spacer from "~/components/atoms/spacer";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient, Tables } from "~/lib/supabase";
import { EditLoan, loanSchema } from "~/components/templates/loan";
import { T } from "~/lib/l10n";

const NewLoan = () => {
  const actionData = useParsedActionData<InsertLoan>();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="request-loan" vars={{ format: "title" }}>
        <h1>Request for a loan</h1>
      </T>
      <Spacer />
      <EditLoan data={actionData} />
    </div>
  );
};

export default NewLoan;

type InsertLoan = Tables["loan"]["Insert"];

export const action: ActionFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const values = await getFormObject(request);
  const user = await getAuthenticatedUser(request, supabase);

  try {
    const loan = loanSchema.parse(values);
    const { error } = await supabase
      .from("loan")
      .insert({
        initiator_id: user.id,
        group_id: user.group_id,
        ...loan,
        currency: "rwf",
      });

    if (error) throw error;

    return redirect("/member/loans");
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof InsertLoan>(errors),
      values,
    });
  }
};
