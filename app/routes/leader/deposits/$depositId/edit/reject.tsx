import { z } from "zod";
import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";

import { Deposit } from "~/components/templates/deposit";
import Modal from "~/components/organisms/modal";
import Form from "~/components/organisms/form";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import { T, useFluent } from "~/lib/l10n";

const RejectDeposit = () => {
  const { _ } = useFluent();
  const deposit = useLoaderData<Deposit>();
  const actionData = useParsedActionData<Deposit>();

  return (
    <Modal title={_("reject-title", { entity: "deposit" })} closeTo="./..">
      <T id="reject-text" vars={{ entity: "deposit" }}>
        <p>
          Are you sure you want to reject this deposit? If yes, provide a reason
          why you rejected it.
        </p>
      </T>
      <Form
        method="post"
        data={actionData}
        schema={[
          {
            component: "textarea",
            label: _("reason-why-rejected", { entity: "deposit" }),
            required: true,
            name: "message",
            defaultValue: deposit.message ?? undefined,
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
                children: _("reject"),
                submitting: _("rejecting"),
              },
              {
                component: "button",
                to: "./.." as any,
                children: _("cancel"),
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

const rejectDepositSchema = z.object({
  message: z.string(),
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.depositId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("deposit")
    .select(
      "*,initiator:initiator_id(id,names,terminated,group_id),loan:loan_id(id,amount,name)",
    )
    .eq("initiator.group_id", user.group_id)
    .eq("deleted", false)
    .eq("initiator.terminated", false)
    .eq("id", parseNumber(params.depositId));

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.depositId) throw notFound;

  const values = await getFormObject(request);

  try {
    const deposit = rejectDepositSchema.parse(values);
    const { data, error } = await supabase
      .from("deposit")
      .update({
        confirmed: false,
        confirmed_at: new Date().toISOString(),
        confirmed_by: user.id,
        message: deposit.message,
        needs_review: false,
        // reviewed: true,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.depositId));

    if (error) throw error;
    return redirect(`/leader/deposits/${params.loanId}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Deposit>(errors),
      values,
    });
  }
};

export default RejectDeposit;
