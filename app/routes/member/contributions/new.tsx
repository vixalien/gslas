import { ActionFunction, json, redirect } from "@remix-run/node";
import Spacer from "~/components/atoms/spacer";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";
import { contributionSchema, EditContribution } from "~/components/templates/contribution";

const NewContribution = () => {
  const actionData = useParsedActionData<InsertContribution>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>New Contribution</h1>
      <Spacer />
      <EditContribution data={actionData} />
    </div>
  );
};

export default NewContribution;

// interface InsertContribution {
//   amount: number;
//   currency: "rwf";
//   method: "momo" | "bank" | "cash" | "other";
//   tx?: string;
//   reason?: string;
// }

type InsertContribution = Tables["contribution"]["Insert"];

export const action: ActionFunction = async ({ request }) => {
  const values = await getFormObject(request);
  const user = await getAuthenticatedUser(request);

  try {
    const contribution = contributionSchema.parse(values);
    const { error } = await supabase
      .from<InsertContribution>("contribution")
      .insert({
        initiator_id: user.id,
        group_id: user.group_id,
        ...contribution,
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
