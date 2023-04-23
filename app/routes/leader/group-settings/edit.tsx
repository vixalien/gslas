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
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

import { EditGroup, GroupPage, Warnings } from "~/components/templates/group";

import Stack from "~/components/atoms/stack";
import { T, useFluent } from "~/lib/l10n";

type Group = Tables["group"]["Update"];

const GroupView = () => {
  const { _ } = useFluent();

  const loaderData = useParsedLoaderData<Group>();
  const actionData = useParsedActionData<Group>();

  const transition = useTransition();

  if (transition.submission) {
    return (
      <GroupPage
        group={{
          ...(actionData.hasValues ? actionData.values : loaderData.values),
          ...Object.fromEntries(transition.submission.formData) as any,
          members: [],
        }}
        showMembers={false}
        settings={true}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <T id="edit-group">
        <h1>Edit Group</h1>
      </T>
      <Warnings terminated={loaderData.values.terminated ?? false} />
      <EditGroup
        data={actionData.hasErrors ? actionData : loaderData}
        button={_("update-group")}
        submitting={_("updating-group")}
        editing={true}
      />
    </Stack>
  );
};

export default GroupView;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  try {
    const { data, error } = await supabase
      .from("group")
      .select(
        "*",
      )
      .eq("id", user.group_id)
      .limit(1)
    .order("id");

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

const sql_date = z
  .preprocess(
    (val) => new Date(val as string).toISOString().split("T")[0],
    z.string(),
  )
  .default(new Date().toISOString().split("T")[0]);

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
  // a date that is first a string, then converted to YYYY-MM-DD format
  established: sql_date,
  last_payout: sql_date,
  next_payout: sql_date,
  // preprocessed to be a number
  shareouts: z.preprocess(
    (a) => parseInt(z.string().parse(a), 10),
    z.number().gte(0),  
  ),
});

export const action: ActionFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  const values = await getFormObject(request);

  try {
    const group = groupSchema.parse(values);
    const { error } = await supabase
      .from("group")
      .update(group)
      .match({ id: user.group_id });

    if (error) throw error;
    return redirect(`/leader/group-settings`);
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof Group>(errors), values });
  }
};
