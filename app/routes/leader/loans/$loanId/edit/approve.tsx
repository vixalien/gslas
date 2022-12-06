import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { parseNumber } from "written";

import { Loan } from "~/components/templates/loan";
import Modal from "~/components/organisms/modal";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import Form from "~/components/organisms/form";
import { normalizeErrors } from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";

const ApproveLoan = () => {
  const { _ } = useFluent();

  return (
    <Modal title={_("approve-title", { entity: "loan" })} closeTo="./..">
      <T id="approve-text" vars={{ entity: "loan" }}>
        <p>
          Are you sure you want to approve this loan?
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

  try {
    const { data, error } = await supabase
      .from("loan")
      .update({
        confirmed: true,
        confirmed_at: new Date().toISOString(),
        confirmed_by_id: user.id,
        message: "",
        needs_review: false,
        reviewed: true,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.loanId))
      .eq("group_id", user.group_id);

    if (error) throw error;
    return redirect(`/leader/loans/${params.loanId}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Loan>(errors),
    });
  }
};

export default ApproveLoan;
