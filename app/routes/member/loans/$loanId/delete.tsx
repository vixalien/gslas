import { LoaderFunction, redirect } from "@remix-run/node";
import { getAuthenticatedUser, supabase, supabaseClient } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.loanId) {
    throw notFound;
  }

  const { error } = await supabase
    .from("loan")
    .update({
      deleted: true,
    })
    // can only edit non-confirmed loans
    .not("confirmed", "is", true)
    .eq("deleted", false)
    .eq("id", params.loanId)
    .eq("initiator_id", user.id);

  console.log("error", error);

  if (error) throw error;

  return redirect(`/member/loans`);
};
