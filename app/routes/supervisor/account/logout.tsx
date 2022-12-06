import { LoaderFunction, redirect } from "@remix-run/node";
import { supabaseClient } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase, response } = await supabaseClient(request);
  // yesterday
  const date = new Date();
  date.setDate(date.getDate() - 1);

  await supabase.auth.signOut();

  return redirect("/session/login", {
    headers: response.headers,
  });
};
