import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { parseNumber } from "written";

import Spacer from "~/components/atoms/spacer";
import {
  contributionSchema,
  EditContribution,
} from "~/components/templates/contribution";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { T, useFluent } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient, Tables } from "~/lib/supabase";

const ContributionEdit = () => {
  const loaderData = useParsedLoaderData<Contribution>();
  const actionData = useParsedActionData<Contribution>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="edit-contribution">
        <h1>Edit Contribution</h1>
      </T>
      <Spacer />
      <EditContribution
        data={actionData.hasValues ? actionData : loaderData}
        button={_("update-contribution")}
        submitting={_("submitting-update-contribution")}
      />
    </div>
  );
};

type Contribution = Tables["contribution"]["Row"];

const notFound = new Response("Not Found", {
  status: 404,
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from("contribution")
    .select("*")
    // can only edit non-confirmed contributions
    .eq("deleted", false)
    .eq("id", params.contributionId)
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return { values: data[0] };
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  if (!params.contributionId) throw notFound;

  const values = await getFormObject(request);

  try {
    const contribution = contributionSchema.parse(values);
    const { data, error } = await supabase
      .from("contribution")
      .update({
        ...contribution,
        needs_review: true,
      })
      .not("confirmed", "is", true)
      .eq("deleted", false)
      .eq("id", parseNumber(params.contributionId))
      .eq("initiator_id", user.id);

    if (error) throw error;
    return redirect(`/member/contributions/${params.contributionId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Contribution>(errors),
      values,
    });
  }
};

export default ContributionEdit;
