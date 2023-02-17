import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import { T, useFluent } from "~/lib/l10n";
import { DashboardCards, DashboardCardsData } from "../../member";
import MemberTable from "../../member/table";
import type { GroupWithMembers } from "../data";

import { useGroupColumns } from "../table";

export const Warnings = ({ terminated }: { terminated: boolean }) => {
  return (
    <>
      {terminated
        ? (
          <div style={{ maxWidth: 600 }}>
            <Note type="warning" variant="contrast">
              This group has been deleted. It's not visible, and it's members
              are unable to log in. It's shown for archive purposes only.
            </Note>
            <Spacer />
          </div>
        )
        : null}
    </>
  );
};

interface GroupPageProps extends DashboardCardsData {
  group: GroupWithMembers;
  showMembers?: boolean;
  settings?: boolean;
  partner?: boolean;
}

export const GroupPage = (
  { group, showMembers = true, settings = false, partner = false, ...props }:
    GroupPageProps,
) => {
  const { _ } = useFluent();

  const groupColumns = useGroupColumns({ partner });

  const members = group.members?.map((member) => {
    return {
      ...member,
      group,
    };
  });

  const to = partner ? "partner" : "supervisor";

  return (
    <div style={{ maxWidth: 1300 }}>
      <T id="group">
        <h1>Group</h1>
      </T>
      <Spacer />
      <Warnings terminated={group.terminated} />
      <Card
        style={{ maxWidth: 600 }}
        title={_("group-details")}
        actions={partner ? null : (
          <Stack direction="row" gap={12}>
            <T id="edit">
              <Button
                to={settings
                  ? `/leader/group-settings/edit`
                  : `/${to}/groups/${group.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
            </T>
            {!settings
              ? (
                <T id={group.terminated ? "reactivate" : "delete"}>
                  <Button
                    to={`/${to}/groups/${group.id}/delete${
                      group.terminated ? "?reactivate" : ""
                    }`}
                    prefix={group.terminated
                      ? <Icons.Replay />
                      : <Icons.Delete />}
                    color="error"
                    variant="inline"
                  >
                    {group.terminated ? "Reactivate" : "Delete"}
                  </Button>
                </T>
              )
              : null}
          </Stack>
        )}
      >
        <Keyset
          columns={groupColumns
            .filter((column) => {
              if (!showMembers && column.accessor === "members") return false;
              return true;
            })}
          row={group}
        />
      </Card>
      <DashboardCards {...props} />
      <Spacer />
      {(members && showMembers)
        ? (
          <>
            <h3>Members</h3>
            <Stack>
              {partner ? null : (
                <Button
                  size="small"
                  to={`/${to}/groups/${group.id}/new`}
                  prefix={<Icons.PlusInline />}
                >
                  New Member
                </Button>
              )}
            </Stack>
            <Spacer block={0.5} />
            <MemberTable
              members={members.sort((m1, m2) =>
                m1.names.localeCompare(m2.names)
              )}
              showGroup={false}
              partner={partner}
            />
            <Spacer />
          </>
        )
        : null}
      <Spacer block={10} />
    </div>
  );
};
