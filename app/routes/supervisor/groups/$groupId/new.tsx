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

import { signUp, supabase, supabaseClient } from "~/lib/supabase";

import type { Group, MemberWithGroup } from "~/components/templates/member";
import { EditMember } from "~/components/templates/member";
import { T, useFluent } from "~/lib/l10n";

type WithGroups = { groups: Pick<Group, "id" | "name">[] };

export default function Login() {
  const loaderData = useLoaderData<LoaderData>();
  const actionData = useParsedActionData<MemberWithGroup, WithGroups>();

  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Create account</h1>
      <Spacer />
      <Card>
        <Description title="Enter details of a member">
          Create an account for a member of a group
        </Description>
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

export const loader: LoaderFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const id = params.groupId;

  if (!id || Number.isNaN(Number(id))) {
    throw notFound;
  }

  const { data: groups, error } = await supabase
    .from("group")
    .select("id,name,province")
    .eq("id", id)
    .eq("terminated", false);

  if (error) throw error;

  return {
    groups,
  } as LoaderData;
};

const notFound = new Response("Not Found", {
  status: 404,
});

export const action: ActionFunction = async ({ request, params }) => {
  const { supabase } = await supabaseClient(request);
  const values = await getFormObject(request);

  const id = params.groupId;

  if (!id || Number.isNaN(Number(id))) {
    throw notFound;
  }

  const { data: groups, error } = await supabase
    .from("group")
    .select("id,name,province")
    .eq("id", id)
    .eq("terminated", false);

  if (error) throw error;

  try {
    const { id } = await signUp(supabase, values as Record<string, string>);

    return redirect(`/supervisor/members/${id}`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof MemberWithGroup>(errors),
      values: {
        ...values,
        // types aren't equal
        group: groups[0],
      },
      groups,
    });
  }
};
