import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";

import { supabase } from "~/lib/supabase";

import { Member, memberColumns, memberSelect } from "~/structured/members";

export const MemberPage = ({ member }: { member: Member }) => {
  console.log("got membeer", member);
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Member</h1>
      <Spacer />
      <Keyset
        columns={memberColumns}
        row={member}
      />
      <Spacer />
      <Stack row gap={12}>
        <Button
          to={`/admin/members/${member.id}/edit`}
          prefix={<Icons.Edit />}
        >
          Edit
        </Button>
        <Button
          to={`/admin/members/${member.id}/delete`}
          prefix={<Icons.Delete />}
          color="error"
          variant="inline"
        >
          Delete
        </Button>
      </Stack>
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
