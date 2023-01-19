import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";

import Badge from "~/components/atoms/badge";
import Icons from "~/components/atoms/icons";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export default function Admin() {
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        title={name}
        subtitle={_("leader")}
        links={[
          {
            text: _("switch-to-member"),
            to: "/member/dashboard",
            badge: (
              <Badge>
                <Icons.Refresh />
              </Badge>
            ),
          },
          {
            text: _("dashboard"),
            to: "/leader/dashboard",
          },
          {
            text: _("group-settings"),
            to: "/leader/group-settings",
          },
          {
            text: _("members"),
            to: "/leader/members",
          },
          {
            text: _("contributions", { capitalization: "uppercase" }),
            to: "/leader/contributions",
          },
          {
            text: _("loans", { capitalization: "uppercase" }),
            to: "/leader/loans",
          },
          {
            text: _("deposits"),
            to: "/leader/deposits",
          },
          // {
          //   text: _("notifications"),
          //   to: "/leader/notifications",
          //   badge: <Badge type="secondary" variant="outline">30</Badge>,
          // },
        ]}
        content={<Outlet />}
        extra={<LanguageSwitcher />}
      />
    </>
  );
}

const logCheck = async ({ request }: { request: Request }) => {
  // TODO: Check if user is admin
  const { supabase } = await supabaseClient(request);
  await getAuthenticatedUser(request, supabase, {
    leader: true,
  });

  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
