import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { supabaseClient, Tables } from "~/lib/supabase";
import { getAuthenticatedSupervisor } from "~/lib/supabase/supervisorAuth";

export default function Admin() {
  const loaderData = useLoaderData<Tables["supervisor"]["Row"]>();
  const isAdmin = loaderData.admin;
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        title={name}
        subtitle={isAdmin ? "Admin" : "Supervisor"}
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
          ...(isAdmin
            ? [{
              text: "Supervisors",
              to: "/supervisor/supervisors",
            }, {
              text: "Partners",
              to: "/supervisor/partners",
            }]
            : []),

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
  const { supabase } = await supabaseClient(request);
  // TODO: Check if user is admin
  const supervisor = await getAuthenticatedSupervisor(request, supabase);

  return supervisor;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
