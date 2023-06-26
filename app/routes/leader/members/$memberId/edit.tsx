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
import {
  createSupabaseAdmin,
  getAuthenticatedUser,
  supabaseClient,
} from "~/lib/supabase";

import type { Group, MemberWithGroup } from "~/components/templates/member";
import {
  EditMember,
  MemberPage,
  memberSelect,
  Warnings,
} from "~/components/templates/member";
import { T, useFluent } from "~/lib/l10n";
import { capitalize } from "written";

type WithGroups = { groups: Pick<Group, "id" | "name" | "province">[] };

const MemberView = () => {
  const { _ } = useFluent();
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
      <T id="edit-member">
        <h2>Edit Member</h2>
      </T>

      <Warnings
        terminated={loaderData.values.terminated ?? false}
        group_terminated={loaderData.values.group?.terminated ?? false}
        group_name={loaderData.values.group?.name ?? ""}
      />
      <EditMember
        data={actionData.hasErrors ? actionData : loaderData}
        button={_("update")}
        submitting={_("updating")}
        editing={true}
        leader={true}
      />
    </Stack>
  );
};

export default MemberView;

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);
  const id = params.memberId;

  const { data, error } = await supabase
    .from("member")
    .select(memberSelect)
    .eq("id", id)
    .eq("group_id", user.group_id);

  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name,province")
    .eq("id", user.group_id);

  if (error || groupErrors) throw error || groupErrors;
  const member = data[0];
  if (!member) {
    throw new Response("Not Found", {
      status: 404,
    });
  }
  return json({ values: member, groups });
};

const sql_date = z
  .preprocess(
    (val) => new Date(val as string).toISOString().split("T")[0],
    z.string(),
  )
  .default(new Date().toISOString().split("T")[0]);

const memberSchema = z.object({
  names: z.string().min(4).max(100),
  phone: z.string().min(9),
  email: z.string().min(1).email(),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => {
      return { message: "is not in the list of valid options" };
    },
  }),
  active: z.preprocess((val) => !!val, z.boolean()).default(false),
  leader: z.preprocess((val) => !!val, z.boolean()).default(false),
  terminated: z.preprocess((val) => !!val, z.boolean()).default(false),
  joined: sql_date,
  country: z.string().trim().min(1).transform(capitalize),
  province: z.string().trim().min(1).transform(capitalize),
  district: z.string().trim().min(1).transform(capitalize),
  sector: z.string().trim().min(1).transform(capitalize),
  cell: z.string().trim().min(1).transform(capitalize),
  village: z.string().trim().min(1).transform(capitalize),
});

export const action: ActionFunction = async ({ request, params }) => {
  const supabaseAdmin = createSupabaseAdmin();
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);
  if (!params.memberId) throw new Response("Not Found", { status: 404 });

  const id = params.memberId;
  const values = await getFormObject(request);

  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name,province")
    .eq("id", user.group_id);

  try {
    const member = memberSchema.parse(values);
    const { data, error } = await supabase
      .from("member")
      .update(member)
      .match({ id })
      .eq("group_id", user.group_id);

    if (member.email) {
      const { error } = await supabaseAdmin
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
