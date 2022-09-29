import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { getAuthenticatedUser } from "~/lib/supabase";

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
        extra={<LanguageSwitcher />}
      />
    </>
  );
}

const logCheck = async ({ request }: { request: Request }) => {
  await getAuthenticatedUser(request);

  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
