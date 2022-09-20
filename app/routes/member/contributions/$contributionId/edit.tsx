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

import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";

const ContributionEdit = () => {
  const loaderData = useParsedLoaderData<Contribution>();
  const actionData = useParsedActionData<Contribution>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Edit Contribution</h1>
      <Spacer />
      <EditContribution
        data={actionData.hasValues ? actionData : loaderData}
        button="Update Contribution"
        submitting="Updating Contribution..."
      />
    </div>
  );
};

type Contribution = Tables["contribution"]["Row"];

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    // can only edit non-confirmed contributions
    .neq("confirmed", true)
    .eq("id", params.contributionId)
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return { values: data[0] };
};

export const action: ActionFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  if (!params.contributionId) throw new Response("Not Found", { status: 404 });

  const id = parseNumber(params.contributionId);
  const values = await getFormObject(request);

  try {
    const contribution = contributionSchema.parse(values);
    const { data, error } = await supabase
      .from<Contribution>("contribution")
      .update(contribution)
      .match({
        id: id,
      })
      .neq("confirmed", true)
      .eq("id", params.contributionId)
      .eq("initiator_id", user.id);

    if (error) throw error;
    return redirect(`/member/contributions/${data[0].id!}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Contribution>(errors),
      values,
    });
  }
};

export default ContributionEdit;
