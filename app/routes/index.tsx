import { redirect, LoaderFunction, ActionFunction } from "@remix-run/node";
import { isAuthenticated } from "~/lib/supabase";

const logCheck = async ({ request }: { request: Request }) => {
  const member = await isAuthenticated(request, true);
  if (!member) return redirect("/session/login");
  else return redirect("/member/dashboard")
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
