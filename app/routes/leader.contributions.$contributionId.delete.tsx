import { LoaderFunction, redirect } from "@remix-run/node";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { error } = await supabase
    .from("contribution")
    .update({
      deleted: true,
    })
    .eq("deleted", false)
    .eq("id", params.contributionId)
    .eq("group_id", user.group_id);

  if (error) throw error;

  return redirect(`/leader/contributions`);
};
