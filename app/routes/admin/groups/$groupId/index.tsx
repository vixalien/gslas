import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";

import { supabase, Tables } from "~/lib/supabase";

import { groupColumns, groupFields } from "~/structured/groups";
import { MemberTable } from "../../members";

type Group = Tables["group"]["Row"] & {
  members?: Tables["member"]["Row"][];
};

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

export const GroupPage = ({ group }: { group: Group }) => {
  const members = group.members?.map((member) => {
    return {
      ...member,
      group,
    };
  });

  return (
    <div style={{ maxWidth: 1300 }}>
      <h1>Group</h1>
      <Spacer />
      <Warnings terminated={group.terminated} />
      <Card
        style={{ maxWidth: 600 }}
        title="Group details"
        actions={
          <Stack direction="row" gap={12}>
            <Button
              to={`/admin/groups/${group.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Button>
            <Button
              to={`/admin/members/${group.id}/delete${
                group.terminated ? "?reactivate" : ""
              }`}
              prefix={group.terminated ? <Icons.Replay /> : <Icons.Delete />}
              color="error"
              variant="inline"
            >
              {group.terminated ? "Reactivate" : "Delete"}
            </Button>
          </Stack>
        }
      >
        <Keyset
          columns={groupColumns}
          row={group}
        />
      </Card>
      <Spacer />
      {members
        ? (
          <>
            <h3>Members</h3>
            <MemberTable
              members={members}
              showGroup={false}
            />
            <Spacer />
          </>
        )
        : null}
      <Stack row gap={12}>
      </Stack>
    </div>
  );
};

const GroupView = () => {
  const data = useLoaderData<LoaderData>();

  return <GroupPage group={data.group} />;
};

export default GroupView;

interface LoaderData {
  group: Group;
}

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.groupId;
  const { data, error } = await supabase
    .from("group")
    .select(groupFields.join(",") + `,members:member!group_id(*)`)
    .eq("id", id);

  if (error) throw error;
  const group = data[0];
  if (!group) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { group } as LoaderData;
};
