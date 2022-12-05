import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { getAuthenticatedSupervisor } from "~/lib/supabase/supervisorAuth";

export default function Admin() {
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        title={name}
        subtitle="Supervisor"
        links={[
          {
            text: _("dashboard"),
            to: "/supervisor/dashboard",
          },
          {
            text: _("groups"),
            to: "/supervisor/groups",
          },
          {
            text: _("members"),
            to: "/supervisor/members",
          },
          {
            text: "Account",
            to: "/supervisor/account",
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
  await getAuthenticatedSupervisor(request);

  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
