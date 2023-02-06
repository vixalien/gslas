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
        subtitle="Partner"
        title={name}
        links={[
          {
            text: "Partner Log In",
            to: "/pu/login",
          },
          {
            text: "Partner Sign Up",
            to: "/pu/signup",
          },
        ]}
        content={<Outlet />}
        extra={<LanguageSwitcher />}
      />
    </>
  );
}
