import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useTransition } from "@remix-run/react";
import { z } from "zod";

import Stack from "~/components/atoms/stack";

import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
  useParsedLoaderData,
} from "~/lib/data";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

import type { Group, MemberWithGroup } from "~/components/templates/member";
import {
  EditMember,
  MemberPage,
  memberSelect,
  Warnings,
} from "~/components/templates/member";

type WithGroups = { groups: Pick<Group, "id" | "name" | "province">[] };

const MemberView = () => {
  const loaderData = useParsedLoaderData<MemberWithGroup, WithGroups>();
  const actionData = useParsedActionData<MemberWithGroup, WithGroups>();

  const transition = useTransition();

  if (transition.submission) {
    return (
      <MemberPage
        member={{
          ...loaderData.values,
          ...actionData.values,
          ...Object.fromEntries(transition.submission.formData) as any,
        }}
        leader={true}
      />
    );
  }

  return (
    <Stack column style={{ maxWidth: 600 }} align="stretch">
      <h1>Edit Member</h1>

      <Warnings
        terminated={loaderData.values.terminated ?? false}
        group_terminated={loaderData.values.group?.terminated ?? false}
        group_name={loaderData.values.group?.name ?? ""}
      />
      <EditMember
        data={actionData.hasErrors ? actionData : loaderData}
        button="Update Member"
        submitting="Updating Member..."
        groups={actionData.raw?.groups || loaderData.raw?.groups || []}
        editing={true}
        leader={true}
      />
    </Stack>
  );
};

export default MemberView;

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const id = params.memberId;

  const { data, error } = await supabase
    .from("member")
    .select(memberSelect)
    .eq("id", id);
  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name,province");

  if (error || groupErrors) throw error || groupErrors;
  const member = data[0];
  if (!member) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return json({ values: member, groups });
};

const memberSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  idcard: z.string().length(16, "must be 16 digits").transform(Number),
  group_id: z.string().transform(Number),
  active: z.preprocess((val) => !!val, z.boolean()).default(false),
  leader: z.preprocess((val) => !!val, z.boolean()).default(false),
  terminated: z.preprocess((val) => !!val, z.boolean()).default(false),
});

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  if (!params.memberId) throw new Response("Not Found", { status: 404 });

  const id = params.memberId;
  const values = await getFormObject(request);

  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name,province");

  try {
    const member = memberSchema.parse(values);
    const { data, error } = await supabase
      .from("member")
      .update(member)
      .match({ id });

    if (member.email) {
      const { error } = await supabase
        .auth.admin.updateUserById(id, {
          email: member.email,
        });

      if (error) throw error;
    }

    if (error || groupErrors) throw error || groupErrors;
    return redirect(`/leader/members/${params!.memberId}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof MemberWithGroup>(errors),
      values: {
        ...values,
        // types aren't equal
        group: groups?.find(({ id }) => id == Number(values.group_id)),
      },
      groups,
    });
  }
};
