import { ActionFunction, LoaderFunction, redirect } from "@remix-run/node";
import { getAuthenticatedUser } from "~/lib/supabase";

const logCheck = async ({ request }: { request: Request }) => {
  await getAuthenticatedUser(request);
  return redirect("/member/dashboard");
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
