import { json, redirect } from "@remix-run/node";
import type { ActionFunction } from "@remix-run/node";
import { useTransition } from "@remix-run/react";
import { capitalize } from "written";
import { z } from "zod";

import Stack from "~/components/atoms/stack";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { supabaseClient } from "~/lib/supabase";

import type { InsertGroup } from "~/components/templates/group";
import { EditGroup, GroupPage } from "~/components/templates/group";

export default function Login() {
  const parsedData = useParsedActionData<InsertGroup>();
  const transition = useTransition();

  if (transition.submission) {
    return (
      <GroupPage
        group={Object.fromEntries(transition.submission.formData) as any}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>New Group</h1>
      <EditGroup data={parsedData} />
    </Stack>
  );
}

const groupSchema = z.object({
  name: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.preprocess((e) => e || undefined, z.string().email().optional()),
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
});

export const action: ActionFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const values = await getFormObject(request);

  try {
    const group = groupSchema.parse(values);
    const { data, error } = await supabase
      .from("group")
      .insert([group])
      .select();
    if (error) throw error;
    return redirect(`/supervisor/groups/${data![0]!.id!}`);
  } catch (errors) {
    return json({ errors: normalizeErrors<keyof InsertGroup>(errors), values });
  }
};
