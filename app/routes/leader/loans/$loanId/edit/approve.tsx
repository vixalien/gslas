import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { parseNumber } from "written";

import { Loan } from "~/components/templates/loan";
import Modal from "~/components/organisms/modal";

import { getAuthenticatedUser, supabase } from "~/lib/supabase";
import Form from "~/components/organisms/form";
import { normalizeErrors } from "~/lib/data";

const ApproveLoan = () => {
  return (
    <Modal title="Approve this loan" closeTo="./..">
      <p>
        Are you sure you want to approve this loan?
      </p>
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
                children: "Approve",
                submitting: "Approving...",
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

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  if (!params.loanId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Loan>("loan")
    .select("*")
    .eq("deleted", false)
    .eq("id", parseNumber(params.loanId))
    .eq("group_id", user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  if (!params.loanId) throw notFound;

  try {
    const { data, error } = await supabase
      .from<Loan>("loan")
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
    return redirect(`/leader/loans/${data[0].id!}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Loan>(errors),
    });
  }
};

export default ApproveLoan;
