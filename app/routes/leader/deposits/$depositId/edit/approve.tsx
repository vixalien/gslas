import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { parseNumber } from "written";

import { Deposit } from "~/components/templates/deposit";
import Modal from "~/components/organisms/modal";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import Form from "~/components/organisms/form";
import { normalizeErrors } from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";

const ApproveDeposit = () => {
  const { _ } = useFluent();
  return (
    <Modal title={_("approve-title", { entity: "deposit" })} closeTo="./..">
      <T id="approve-text" vars={{ entity: "deposit" }}>
        <p>
          Are you sure you want to approve this deposit?
        </p>
      </T>
      <Form
        method="post"
        schema={[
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
                children: _("approve"),
                submitting: _("approving"),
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
    .eq("initiator.group_id" as any, user.group_id)
    .eq("deleted", false)
    .eq("initiator.terminated" as any, false)
    .eq("id", parseNumber(params.depositId));

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.depositId) throw notFound;

  try {
    const { data, error } = await supabase
      .from("deposit")
      .update({
        confirmed: true,
        confirmed_at: new Date().toISOString(),
        confirmed_by: user.id,
        message: "",
        needs_review: false,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.depositId));
    // .eq("group_id", user.group_id);

    if (error) throw error;
    return redirect(`/leader/deposits/${params.depositId}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Deposit>(errors),
    });
  }
};

export default ApproveDeposit;
