import { ActionFunction, LoaderFunction, redirect } from "@remix-run/node";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const logCheck = async ({ request }: { request: Request }) => {
  const { supabase } = await supabaseClient(request);
  await getAuthenticatedUser(request, supabase);

  return redirect("/member/dashboard");
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
