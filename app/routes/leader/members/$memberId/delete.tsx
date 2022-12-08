import type { LoaderFunction } from "@remix-run/node";
import { redirect } from "@remix-run/node";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ params, request }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);
  const reactivate = new URL(request.url).searchParams.has("reactivate");

  const id = params.memberId;
  if (!id) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  const { error } = await supabase
    .from("member")
    .update({ terminated: !reactivate })
    .match({ id })
    .eq("group_id", user.group_id);

  if (error) throw error;

  return redirect(`/leader/members`);
};
