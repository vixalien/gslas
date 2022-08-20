import { Outlet } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import { Sidebar } from "~/components/organisms/navbar";

export default function Admin() {
  return (
    <>
      <Sidebar
        title="GSLOs"
        links={[
          {
            text: "Login",
            to: "/session/login",
          },
          {
            text: "Sign Up",
            to: "/session/signup",
          },
        ]}
        content={<Outlet />}
      />
    </>
  );
}
