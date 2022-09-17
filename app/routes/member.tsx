import { ActionFunction, LoaderFunction, redirect } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import { Sidebar } from "~/components/organisms/navbar";

import { name } from "~/constants/app.json";
import { isAuthenticated } from "~/lib/supabase";

export default function Admin() {
  return (
    <>
      <Sidebar
        title={name}
        subtitle="Member"
        links={[
          {
            text: "Dashboard",
            to: "/member/dashboard",
          },
          {
            text: "Contributions",
            to: "/member/contributions",
          },
          {
            text: "Loans",
            to: "/member/loans",
          },
          {
            text: "Account",
            to: "/member/account",
          },
        ]}
        content={<Outlet />}
      />
    </>
  );
}

const logCheck = async ({ request }: { request: Request }) => {
  const member = await isAuthenticated(request, true);
  if (!member) return redirect("/session/login");

  return null;
};
export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
