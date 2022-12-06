import { z } from "zod";
import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";

import { Contribution } from "~/components/templates/contribution";
import Modal from "~/components/organisms/modal";
import Form from "~/components/organisms/form";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import { T, useFluent } from "~/lib/l10n";

const RejectContribution = () => {
  const { _ } = useFluent();
  const contribution = useLoaderData<Contribution>();
  const actionData = useParsedActionData<Contribution>();

  return (
    <Modal title={_("reject-title", { entity: "contribution" })} closeTo="./..">
      <T id="reject-text" vars={{ entity: "contribution" }}>
        <p>
          Are you sure you want to reject this contribution? If yes, provide a
          reason why you rejected it.
        </p>
      </T>
      <Form
        method="post"
        data={actionData}
        schema={[
          {
            component: "textarea",
            label: _("reason-why-rejected", { entity: "contribution" }),
            required: true,
            name: "message",
            defaultValue: contribution.message ?? undefined,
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

const rejectContributionSchema = z.object({
  message: z.string(),
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("contribution")
    .select("*")
    .eq("deleted", false)
    .eq("id", parseNumber(params.contributionId))
    .eq("group_id", user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.contributionId) throw notFound;

  const values = await getFormObject(request);

  try {
    const contribution = rejectContributionSchema.parse(values);
    const { data, error } = await supabase
      .from("contribution")
      .update({
        confirmed: false,
        confirmed_at: new Date().toISOString(),
        confirmed_by_id: user.id,
        message: contribution.message,
        needs_review: false,
        reviewed: true,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.contributionId));

    if (error) throw error;
    return redirect(`/leader/contributions/${params.contributionId}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Contribution>(errors),
      values,
    });
  }
};

export default RejectContribution;
