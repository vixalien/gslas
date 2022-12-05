import { z } from "zod";
import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";

import { Loan } from "~/components/templates/loan";
import Modal from "~/components/organisms/modal";
import Form from "~/components/organisms/form";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const RejectLoan = () => {
  const loan = useLoaderData<Loan>();
  const actionData = useParsedActionData<Loan>();

  return (
    <Modal title="Reject this loan" closeTo="./..">
      <p>
        Are you sure you want to reject this loan? If yes, provide a reason why
        you rejected it.
      </p>
      <Form
        method="post"
        data={actionData}
        schema={[
          {
            component: "textarea",
            label: "Reason why you rejected this loan",
            required: true,
            name: "message",
            defaultValue: loan.message ?? undefined,
          },
          {
            component: "schema",
            name: "container",
            align: "flex-start",
            row: true,
            schema: [
              {
                component: "button",
                type: "submit",
                name: "submit",
                children: "Reject",
                submitting: "Rejecting...",
              },
              {
                component: "button",
                to: "./.." as any,
                children: "Cancel",
                name: "cancel",
                variant: "inline",
              },
            ],
          },
        ]}
      />
    </Modal>
  );
};

const notFound = new Response("Not Found", {
  status: 404,
});

const rejectLoanSchema = z.object({
  message: z.string(),
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("loan")
    .select("*")
    .eq("deleted", false)
    .eq("id", parseNumber(params.loanId))
    .eq("group_id", user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId) throw notFound;

  const values = await getFormObject(request);

  try {
    const loan = rejectLoanSchema.parse(values);
    const { data, error } = await supabase
      .from("loan")
      .update({
        confirmed: false,
        confirmed_at: new Date().toISOString(),
        confirmed_by_id: user.id,
        message: loan.message,
        needs_review: false,
        reviewed: true,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.loanId));

    if (error) throw error;
    return redirect(`/leader/loans/${params.loanId}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Loan>(errors),
      values,
    });
  }
};

export default RejectLoan;
