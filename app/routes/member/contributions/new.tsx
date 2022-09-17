import { ActionFunction, json, redirect } from "@remix-run/node";
import { z } from "zod";
import Spacer from "~/components/atoms/spacer";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import Form from "~/components/organisms/form";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";

const NewContribution = () => {
  const actionData = useParsedActionData<InsertContribution>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>New Contribution</h1>
      <Spacer />
      {actionData?.hasErrors
        ? (
          <>
            {console.log("invalid data", actionData.errors)}
            <Note type="error">
              {actionData.errorType === "validation"
                ? "The data you provided is invalid. Please double check and try again."
                : `An unexpected error occured: ${
                  (actionData.errors as any)?.message?.toString()
                } (Code: ${(actionData.errors as any)?.code})`}
            </Note>
            <Spacer block={0.5} />
          </>
        )
        : null}
      <Card>
        <Form
          method="post"
          data={actionData}
          schema={[
            {
              component: "schema",
              direction: "row",
              name: "amount-and-currency",
              schema: [
                {
                  component: "input",
                  name: "amount",
                  label: "Amount",
                  type: "number",
                  required: true,
                },
                {
                  component: "select",
                  name: "currency",
                  label: "Currency",
                  defaultValue: "rwf",
                  options: [{
                    text: "RWF",
                    value: "rwf",
                  }],
                  width: "min-content",
                  required: true,
                },
              ],
            },
            {
              component: "select",
              label: "Contribution method",
              options: [{
                text: "Mobile money",
                value: "momo",
              }, {
                text: "Bank transfer",
                value: "bank",
              }, {
                text: "Cash",
                value: "cash",
              }, {
                text: "Other (Specify in details)",
                value: "other",
              }],
              name: "method",
              required: true,
            },
            {
              component: "input",
              label: "Transaction number (If applicable)",
              name: "tx",
            },
            {
              component: "textarea",
              label: "Details (If applicable)",
              name: "reason",
              rows: 5,
              placeholder: "Details are optional",
            },
            {
              component: "spacer",
              name: "button-spacer",
              block: 0.5,
            },
            {
              component: "button",
              type: "submit",
              name: "submit",
              children: "Submit",
              submitting: "Submitting...",
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default NewContribution;

const contributionSchema = z.object({
  amount: z.preprocess(
    (e) => parseFloat(z.string().parse(e)),
    z.number().min(1),
  ),
  currency: z.enum(["rwf"]),
  method: z.enum(["momo", "bank", "cash", "other"]),
  tx: z.string().optional(),
  reason: z.string().optional(),
});

interface InsertContribution {
  amount: number;
  currency: "rwf";
  method: "momo" | "bank" | "cash" | "other";
  tx?: string;
  reason?: string;
}

export const action: ActionFunction = async ({ request }) => {
  const values = await getFormObject(request);
  try {
    const user = await getAuthenticatedUser(request);
  } catch (e) {
    console.log("no user");
  }

  const user = { id: "1", group_id: 2 };

  try {
    const contribution = contributionSchema.parse(values);
    const { error } = await supabase
      .from<Tables["contribution"]["Insert"]>("contribution")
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
