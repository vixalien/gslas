import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Spacer from "~/components/atoms/spacer";
import Description from "~/components/molecules/description";
import Card from "~/components/organisms/card";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";

import { signUp, supabase } from "~/lib/supabase";

import type { Group, MemberWithGroup } from "~/components/templates/member";
import { EditMember } from "~/components/templates/member";

type WithGroups = { groups: Pick<Group, "id" | "name">[] };

export default function Login() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useParsedActionData<MemberWithGroup, WithGroups>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Signup</h1>
      <Spacer />
      <Card>
        <Description title="Provide your credentials">
          Enter the required details to create an account. After you create your
          account, the administration of your group will have to approve the
          account before you can log in. You'll get a notification when your
          account is approved.
        </Description>
      </Card>
      <Spacer />
      <EditMember
        data={actionData}
        groups={loaderData.groups}
        editing={false}
        password={true}
        button="Signup"
        submitting="Signing up..."
      />
    </div>
  );
}

interface LoaderData {
  groups: Pick<Group, "name" | "id">[];
}

export const loader: LoaderFunction = async () => {
  const { data, error } = await supabase
    .from("group")
    .select("name,id")
    .eq("terminated", false);

  if (error) throw error;

  return {
    groups: data,
  } as LoaderData;
};

export const action: ActionFunction = async ({ request, params }) => {
  const values = await getFormObject(request);

  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name")
    .eq("terminated", false);

  try {
    if (groupErrors) throw groupErrors;

    const { id } = await signUp(values as Record<string, string>);

    return redirect(`/admin/members/${id}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof MemberWithGroup>(errors),
      values: {
        ...values,
        // types aren't equal
        group: groups?.find(({ id }) => id == values.group_id),
        hello: "hola",
      },
      groups,
    });
  }
};
