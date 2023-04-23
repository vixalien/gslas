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
import { useLoaderData } from "@remix-run/react";

const ApproveLoan = () => {
  const { _ } = useFluent();
  const paid_boolean = useLoaderData<Loan>().paid;
  const paid = paid_boolean ? "paid" : "not-paid";

  return (
    <Modal title={_("paid-title", { paid })} closeTo="./..">
      <T id="paid-text" vars={{ paid }}>
        <p>
          Are you sure you want to mark this loan as fully paid?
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
                children: _("mark-as-paid", { paid }),
                submitting: _("marking-as-paid", { paid }),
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
  const { supabase } = supabaseClient(request);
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
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.loanId) throw notFound;

  const { data, error } = await supabase
    .from("loan")
    .select("paid")
    .limit(1)
    .order("id");

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  try {
    const { error } = await supabase
      .from("loan")
      .update({
        paid: !data[0].paid,
        paid_at: new Date().toISOString(),
        paid_by_id: user.id,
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
