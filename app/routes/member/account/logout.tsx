import { LoaderFunction, redirect } from "@remix-run/node";
import { isAuthenticated, supabaseToken } from "~/lib/supabase";

export const loader: LoaderFunction = async ({ request }) => {
  // yesterday
  const date = new Date();
  date.setDate(date.getDate() - 1);

  return redirect("/session/login", {
    headers: {
      "Set-Cookie": await supabaseToken.serialize("", {
        expires: date,
        maxAge: -1,
      }),
    },
  });
};
