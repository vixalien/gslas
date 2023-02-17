import { prettyPercent, prettyPrice } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card, { StatusCards } from "~/components/organisms/card";

import { T, useFluent } from "~/lib/l10n";
import { Functions } from "~/lib/supabase";
import { DashboardCards, DashboardCardsData } from "../dash";

import type { MemberWithGroup } from "../data";
import { useMemberColumns } from "../table";

export const Warnings = (
  { terminated, group_terminated, group_name }: {
    terminated: boolean;
    group_terminated: boolean;
    group_name: string;
  },
) => {
  return (
    <>
      {terminated
        ? (
          <div style={{ maxWidth: 600 }}>
            <Note type="warning" variant="contrast">
              This member account has been deleted. It is not visible, and the
              account owner is unable to login. It's shown for archive purposes
              only.
            </Note>
            <Spacer />
          </div>
        )
        : null}
      {group_terminated
        ? (
          <div style={{ maxWidth: 600 }}>
            <Note type="warning" variant="contrast">
              This member account's group ({group_name}) has been deleted. The
              group is not visible, and it's members are unable to log in. It's
              shown for archive purposes only.
            </Note>
            <Spacer />
          </div>
        )
        : null}
    </>
  );
};

interface MemberPageProps extends DashboardCardsData {
  member: MemberWithGroup;
  showLinks?: boolean;
  profile?: boolean;
  leader?: boolean;
  partner?: boolean;
}

export const MemberPage = (
  {
    member,
    showLinks,
    profile,
    leader = false,
    partner = false,
    ...props
  }: MemberPageProps,
) => {
  const { _ } = useFluent();

  const title = profile ? _("account-details") : _("member-details");

  const memberColumns = useMemberColumns(
    {
      showGroup: leader ? false : true,
      showLinks,
      profile: true,
    },
    leader,
    undefined,
    partner,
  );

  const a = leader ? "leader" : partner ? "partner" : "supervisor";

  return (
    <div style={{ maxWidth: 800 }}>
      <h1>{title}</h1>
      <Spacer />
      <Warnings
        terminated={member.terminated}
        group_terminated={member.group.terminated}
        group_name={member.group.name}
      />
      <Card
        actions={partner ? null : (
          <Stack row gap={12}>
            <T id="edit">
              <Button
                to={profile
                  ? `/member/account/edit`
                  : `/${a}/members/${member.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
            </T>
            {profile
              ? (
                <T id="logout">
                  <Button
                    to={`/member/account/logout`}
                    color="error"
                    variant="inline"
                  >
                    Log Out
                  </Button>
                </T>
              )
              : (
                <Button
                  to={`/${a}/members/${member.id}/delete${
                    member.terminated ? "?reactivate" : ""
                  }`}
                  prefix={member.terminated
                    ? <Icons.Replay />
                    : <Icons.Delete />}
                  color="error"
                  variant="inline"
                >
                  {member.terminated ? _("reactivate") : _("delete")}
                </Button>
              )}
          </Stack>
        )}
      >
        <Keyset
          columns={memberColumns}
          row={member}
        />
      </Card>
      <DashboardCards {...props} />
      <Spacer block={12} />
    </div>
  );
};
