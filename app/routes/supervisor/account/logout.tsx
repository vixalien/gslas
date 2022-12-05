import { LoaderFunction, redirect } from "@remix-run/node";
import { supabaseToken } from "~/lib/supabase";

export const loader: LoaderFunction = async () => {
  // yesterday
  const date = new Date();
  date.setDate(date.getDate() - 1);

  return redirect("/supervisor-auth", {
    headers: {
      "Set-Cookie": await supabaseToken.serialize("", {
        expires: date,
        maxAge: -1,
      }),
    },
  });
};
