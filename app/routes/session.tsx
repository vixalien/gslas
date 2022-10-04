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
        title={name}
        links={[
          {
            text: _("login"),
            to: "/session/login",
          },
          {
            text: _("signup"),
            to: "/session/signup",
          },
        ]}
        content={<Outlet />}
        extra={<LanguageSwitcher />}
      />
    </>
  );
}
