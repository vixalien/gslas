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

import { signUp, supabaseClient } from "~/lib/supabase";

import type { Group, MemberWithGroup } from "~/components/templates/member";
import { EditMember } from "~/components/templates/member";
import { T, useFluent } from "~/lib/l10n";

type WithGroups = { groups: Pick<Group, "id" | "name" | "province">[] };

export default function Login() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useParsedActionData<MemberWithGroup, WithGroups>();

  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <T id="signup">
        <h1>Signup</h1>
      </T>
      <Spacer />
      <Card>
        <T id="provide-credentials-text">
          <Description title={_("provide-credentials")}>
            Enter the required details to create an account. After you create
            your account, the administration of your group will have to approve
            the account before you can log in. You'll get a notification when
            your account is approved.
          </Description>
        </T>
      </Card>
      <Spacer />
      <EditMember
        data={actionData}
        groups={loaderData.groups}
        editing={false}
        password={true}
        button={_("signup-action")}
        submitting={_("submitting-signup")}
      />
    </div>
  );
}

interface LoaderData {
  groups: Pick<Group, "name" | "id" | "province">[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const { data, error } = await supabase
    .from("group")
    .select("name,id,province")
    .eq("terminated", false);

  if (error) throw error;

  return {
    groups: data,
  } as LoaderData;
};

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = supabaseClient(request);
  const values = await getFormObject(request);

  const { data: groups, error: groupErrors } = await supabase
    .from("group")
    .select("id,name,province")
    .eq("terminated", false);

  try {
    if (groupErrors) throw groupErrors;

    await signUp(supabase, values as Record<string, string>);

    return redirect(`/session/login`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof MemberWithGroup>(errors),
      values: {
        ...values,
        // types aren't equal
        group: groups?.find(({ id }) =>
          id == Number(values.group_id as string)
        ),
      },
      groups,
    });
  }
};
