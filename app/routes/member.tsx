import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import Badge from "~/components/atoms/badge";
import Icons from "~/components/atoms/icons";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export default function Admin() {
  const { _ } = useFluent();
  const leader = useLoaderData<boolean>();

  return (
    <>
      <Sidebar
        title={name}
        subtitle={_("member")}
        links={[
          ...(leader
            ? [{
              text: _("switch-to-leader"),
              to: "/leader/dashboard",
              badge: (
                <Badge>
                  <Icons.Refresh />
                </Badge>
              ),
            }]
            : []),
          {
            text: _("dashboard"),
            to: "/member/dashboard",
          },
          {
            text: _("contributions", {
              capitalization: "uppercase",
            }),
            to: "/member/contributions",
          },
          {
            text: _("loans", {
              capitalization: "uppercase",
            }),
            to: "/member/loans",
          },
          {
            text: _("account", {
              capitalization: "uppercase",
            }),
            to: "/member/account",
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
  const user = await getAuthenticatedUser(request, supabase);

  return user.leader;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
