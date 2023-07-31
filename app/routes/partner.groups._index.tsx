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
import Spinner from "~/components/atoms/spinner";
import Card from "~/components/organisms/card";
import { GroupsTable } from "~/components/templates/group";
import { GroupWithMemberIds } from "~/components/templates/member";

const Groups = () => {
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
        <h1>Groups</h1>
        <Button
          to="/partner/groups/new"
          prefix={<Icons.PlusInline />}
          size="small"
        >
          New Group
        </Button>
      </Stack>
      <Spacer />
      <GroupsTable
        groups={data.groups.sort((g1, g2) => g1.name.localeCompare(g2.name))}
        partner={true}
      />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/partner/groups">
            <Stack column gap={14}>
              <Checkbox
                name="show_deleted"
                defaultChecked={searchParams.has("show_deleted")}
                disabled={submitting}
              >
                Show deleted groups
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
  groups: GroupWithMemberIds[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const terminated = new URL(request.url).searchParams.has("show_deleted");

  const { data, error } = await supabase
    .from("group")
    .select(
      "id,name,district,sector,cell,village,province,phone,email,created_at,country,terminated,members:member!group_id(id)",
    )
    .eq("terminated", terminated);

  if (error) throw error;

  return {
    groups: data,
  };
};

export default Groups;
