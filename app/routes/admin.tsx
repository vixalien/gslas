import { ActionFunction, LoaderFunction, redirect } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { getAuthenticatedUser } from "~/lib/supabase";

export default function Admin() {
  return (
    <>
      <Sidebar
        title={name}
        subtitle="Admin"
        links={[
          {
            text: "Dashboard",
            to: "/admin/dashboard",
          },
          {
            text: "Groups",
            to: "/admin/groups",
          },
          {
            text: "Members",
            to: "/admin/members",
          },
          {
            text: "Transactions",
            to: "/transactions",
          },
          {
            text: "Notifications",
            to: "/notifications",
            badge: <Badge type="secondary" variant="outline">30</Badge>,
          },
          {
            text: "Account",
            to: "/account",
          },
        ]}
        content={<Outlet />}
        extra={<LanguageSwitcher />}
      />
    </>
  );
}

const logCheck = async ({ request }: { request: Request }) => {
  // TODO: Check if user is admin
  await getAuthenticatedUser(request);

  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
