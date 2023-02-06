import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { supabaseClient, Tables } from "~/lib/supabase";
import { getAuthenticatedPartner } from "~/lib/supabase/partnerAuth";

export default function Admin() {
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        title={name}
        subtitle="Partner"
        links={[
          {
            text: _("dashboard"),
            to: "/partner/dashboard",
          },
          {
            text: _("groups"),
            to: "/partner/groups",
          },
          {
            text: _("members"),
            to: "/partner/members",
          },
          {
            text: "Account",
            to: "/partner/account",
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
  await getAuthenticatedPartner(request, supabase);
  
  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
