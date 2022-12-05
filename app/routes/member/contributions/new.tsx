import { ActionFunction, json, redirect } from "@remix-run/node";
import Spacer from "~/components/atoms/spacer";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient, Tables } from "~/lib/supabase";
import {
  contributionSchema,
  EditContribution,
} from "~/components/templates/contribution";
import { T } from "~/lib/l10n";

const NewContribution = () => {
  const actionData = useParsedActionData<InsertContribution>();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="contribute" vars={{ format: "title" }}>
        <h1>New Contribution</h1>
      </T>
      <Spacer />
      <EditContribution data={actionData} />
    </div>
  );
};

export default NewContribution;

type InsertContribution = Tables["contribution"]["Insert"];

export const action: ActionFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const values = await getFormObject(request);
  const user = await getAuthenticatedUser(request, supabase);

  try {
    const contribution = contributionSchema.parse(values);
    const { error } = await supabase
      .from("contribution")
      .insert({
        initiator_id: user.id,
        group_id: user.group_id,
        ...contribution,
        needs_review: true,
      });

    if (error) throw error;

    return redirect("/member/contributions");
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof InsertContribution>(errors),
      values,
    });
  }
};
