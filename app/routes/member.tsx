import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Outlet } from "@remix-run/react";
import { Sidebar } from "~/components/organisms/navbar";
import LanguageSwitcher from "~/components/templates/nav/language-switcher";

import { name } from "~/constants/app.json";
import { useFluent } from "~/lib/l10n";
import { getAuthenticatedUser } from "~/lib/supabase";

export default function Admin() {
  const { _ } = useFluent();

  return (
    <>
      <Sidebar
        title={name}
        subtitle={_("member")}
        links={[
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
  await getAuthenticatedUser(request);

  return null;
};

export const loader: LoaderFunction = logCheck;
export const action: ActionFunction = logCheck;
