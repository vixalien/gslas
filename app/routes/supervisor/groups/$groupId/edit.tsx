import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useTransition } from "@remix-run/react";
import { z } from "zod";
import { capitalize, parseNumber } from "written";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import type { Tables } from "~/lib/supabase";
import { supabaseClient } from "~/lib/supabase";

import { EditGroup, GroupPage, Warnings } from "~/components/templates/group";

import Stack from "~/components/atoms/stack";

type Group = Tables["group"]["Update"];

const GroupView = () => {
  const loaderData = useParsedLoaderData<Group>();
  const actionData = useParsedActionData<Group>();

  const transition = useTransition();

  if (transition.submission) {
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
      <Warnings terminated={loaderData.values.terminated ?? false} />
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

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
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
  const { supabase } = await supabaseClient(request);
  if (!params.groupId) throw new Response("Not Found", { status: 404 });

  const id = parseNumber(params.groupId);
  const values = await getFormObject(request);

  try {
    const group = groupSchema.parse(values);
    const { error } = await supabase
      .from("group")
      .update(group)
      .match({ id });

    if (error) throw error;
    return redirect(`/supervisor/groups/${params.groupId}`);
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof Group>(errors), values });
  }
};
