import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";

export default function Admin() {
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        subtitle="Supervisor"
        title={name}
        links={[
          {
            text: "Supervisor Log In",
            to: "/supervisor-auth/login",
          },
          {
            text: "Supervisor Sign Up",
            to: "/supervisor-auth/signup",
          },
        ]}
        content={<Outlet />}
        extra={<LanguageSwitcher />}
      />
    </>
  );
}
