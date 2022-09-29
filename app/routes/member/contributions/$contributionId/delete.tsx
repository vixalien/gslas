import { LoaderFunction, redirect } from "@remix-run/node";
import { Contribution } from "~/components/templates/contribution";
import { getAuthenticatedUser, supabase } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { error } = await supabase
    .from<Contribution>("contribution")
    .update({
      deleted: true,
    })
    // can only edit non-confirmed contributions
    .not("confirmed", "is", true)
    .eq("deleted", false)
    .eq("id", params.contributionId)
    .eq("initiator_id", user.id);

  if (error) throw error;

  return redirect(`/member/contributions`);
};
