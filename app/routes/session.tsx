import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";

export default function Admin() {
  return (
    <>
      <Sidebar
        title={name}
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
        extra={<LanguageSwitcher />}
      />
    </>
  );
}
