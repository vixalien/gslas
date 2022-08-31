import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";

import { supabase } from "~/lib/supabase";

import { getMemberColumns, Member, memberSelect } from "~/structured/members";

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

export const MemberPage = ({ member }: { member: Member }) => {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Member</h1>
      <Spacer />
      <Warnings
        terminated={member.terminated}
        group_terminated={member.group.terminated}
        group_name={member.group.name}
      />
      <Card
        title="Member details"
        actions={
          <Stack row gap={12}>
            <Button
              to={`/admin/members/${member.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Button>
            <Button
              to={`/admin/members/${member.id}/delete${
                member.terminated ? "?reactivate" : ""
              }`}
              prefix={member.terminated ? <Icons.Replay /> : <Icons.Delete />}
              color="error"
              variant="inline"
            >
              {member.terminated ? "Reactivate" : "Delete"}
            </Button>
          </Stack>
        }
      >
        <Keyset
          columns={getMemberColumns(true)}
          row={member}
        />
      </Card>
      <Spacer />
    </div>
  );
};

const MemberView = () => {
  const data = useLoaderData<LoaderData>();

  return <MemberPage member={data.member} />;
};

export default MemberView;

interface LoaderData {
  member: Member;
}

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.memberId;

  const { data, error } = await supabase
    .from("member")
    .select(memberSelect)
    .eq("id", id);

  if (error) throw error;
  const member = data[0];
  if (!member) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return { member } as LoaderData;
};
