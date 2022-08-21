import { Outlet } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import { Sidebar } from "~/components/organisms/navbar";

export default function Admin() {
  return (
    <>
      <Sidebar
        title="GSLOs"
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
            text: "Transactions",
            to: "/transactions",
          },
          {
            text: "Notifications",
            to: "/notifications",
            badge: <Badge type="secondary" variant="outline">30</Badge>,
          },
          {
            text: "Members",
            to: "/members",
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
