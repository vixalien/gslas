import { Outlet } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import { Sidebar } from "~/components/organisms/navbar";

import { name } from "~/constants/app.json";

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
      />
    </>
  );
}
