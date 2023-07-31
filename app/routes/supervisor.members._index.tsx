import type { LoaderFunction } from "@remix-run/node";
import {
  Form,
  useLoaderData,
  useSearchParams,
  useNavigation,
} from "@remix-run/react";

import { supabaseClient } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import Icons from "~/components/atoms/icons";

import Checkbox from "~/components/atoms/checkbox";
import Card from "~/components/organisms/card";
import Spinner from "~/components/atoms/spinner";
import { memberSelect, MemberWithGroup } from "~/components/templates/member";
import { MemberTable } from "~/components/templates/member";

const Members = () => {
  const data = useLoaderData<LoaderData>();
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const submitting = !!navigation.formData;

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <h1>
          {searchParams.has("show_deleted")
            ? "Deleted member accounts"
            : "Members"}
        </h1>
      </Stack>
      <Spacer />
      <MemberTable
        members={data.members.sort((m1, m2) =>
          m1.names.localeCompare(m2.names)
        )}
        supervisor={true}
      />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/supervisor/members">
            <Stack column gap={14}>
              <Checkbox
                name="show_deleted"
                defaultChecked={searchParams.has("show_deleted")}
                disabled={submitting}
              >
                Show deleted member accounts
              </Checkbox>
              <Button
                prefix={submitting ? <Spinner /> : <Icons.Pass /> as any}
                size="small"
                disabled={submitting}
              >
                {submitting ? "Updating..." : "Update"}
              </Button>
            </Stack>
          </Form>
        </Card>
      </details>
    </Stack>
  );
};

interface LoaderData {
  members: MemberWithGroup[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const terminated = new URL(request.url).searchParams.has("show_deleted");

  const { data, error } = await supabase
    .from("member")
    .select(
      memberSelect,
    )
    .eq("terminated", terminated);

  if (error) throw error;
  return {
    members: data,
  };
};

export default Members;
