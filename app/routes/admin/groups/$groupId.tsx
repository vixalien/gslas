import { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";

import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { Column, getValue, Row } from "~/components/organisms/table";

import { supabase, Tables } from "~/lib/supabase";

import { groupColumns, groupFields } from "~/structured/groups";

const fields = [
  "id",
  "name",
  "district",
  "sector",
  "cell",
  "village",
  "province",
  "phone",
  "email",
  "created_at",
] as const;

type Group = Tables["group"]["Row"];

export const Keyset = ({ columns, row }: { columns: Column[]; row: Row }) => {
  return (
    <Stack column>
      {columns.map((column) => {
        return (
          <Description key={column.header!} title={column.header || "Data"}>
            {getValue(column, row)}
          </Description>
        );
      })}
    </Stack>
  );
};

export const GroupPage = ({ group }: { group: Group }) => {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Group</h1>
      <Spacer />
      <Keyset columns={groupColumns} row={group} />
      <Spacer />
      <Stack row gap={12}>
        <Button
          to={`/admin/groups/${group.id}/edit`}
          prefix={<Icons.Edit />}
        >
          Edit
        </Button>
        <Button
          to={`/admin/groups/${group.id}/delete`}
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
    .select(groupFields.join(","))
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
