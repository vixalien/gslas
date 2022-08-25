import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { useTransition } from "@remix-run/react";
import { z } from "zod";
import { capitalize, parseNumber } from "written";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { supabase, Tables } from "~/lib/supabase";

import { EditGroup, groupFields } from "~/structured/groups";
import { GroupPage } from ".";
import Stack from "~/components/atoms/stack";

type Group = Tables["group"]["Update"];

const GroupView = () => {
  const loaderData = useParsedLoaderData<Group>();
  const actionData = useParsedActionData<Group>();

  const transition = useTransition();

  if (transition.submission) {
    console.table({
      ...(actionData.hasValues ? actionData.values : loaderData.values),
      ...Object.fromEntries(transition.submission.formData) as any,
    });
    return (
      <GroupPage
        group={{
          ...(actionData.hasValues ? actionData.values : loaderData.values),
          ...Object.fromEntries(transition.submission.formData) as any,
        }}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>Edit Group</h1>
      <EditGroup
        data={actionData.hasErrors ? actionData : loaderData}
        button="Update Group"
        submitting="Updating Group..."
        editing={true}
      />
    </Stack>
  );
};

export default GroupView;

export const loader: LoaderFunction = async ({ params }) => {
  const id = params.groupId;
  try {
    const { data, error } = await supabase
      .from("group")
      .select(
        "id,name,phone,email,country,province,district,sector,cell,village,terminated",
      )
      .eq("id", id);

    if (error) throw error;
    const group = data[0];
    if (!group) {
      throw new Response("Not Found", {
        status: 404,
      });
    }
    return { values: group };
  } catch (error) {
    throw error;
  }
};

const groupSchema = z.object({
  name: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
  terminated: z.preprocess((val) => !!val, z.boolean()).default(false),
});

export const action: ActionFunction = async ({ request, params }) => {
  if (!params.groupId) throw new Response("Not Found", { status: 404 });

  const id = parseNumber(params.groupId);
  const values = await getFormObject(request);

  try {
    const group = groupSchema.parse(values);
    const { data, error } = await supabase
      .from<Group>("group")
      .update(group)
      .match({ id });

    if (error) throw error;
    return redirect(`/admin/groups/${data[0].id!}`);
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof Group>(errors), values });
  }
};
