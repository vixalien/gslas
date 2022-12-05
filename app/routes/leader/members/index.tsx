import type { LoaderFunction } from "@remix-run/node";
import {
  Form,
  useLoaderData,
  useSearchParams,
  useTransition,
} from "@remix-run/react";

import Stack from "~/components/atoms/stack";
import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import Icons from "~/components/atoms/icons";

import Checkbox from "~/components/atoms/checkbox";
import Card from "~/components/organisms/card";
import Spinner from "~/components/atoms/spinner";
import type { MemberWithGroup } from "~/components/templates/member";
import { MemberTable } from "~/components/templates/member";

import { supabaseClient } from "~/lib/supabase";

const Members = () => {
  const data = useLoaderData<LoaderData>();
  const [searchParams] = useSearchParams();
  const transition = useTransition();
  const submitting = transition.state === "submitting";
  const show_param = searchParams.get("show");

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <h1>
          {show_param === "deleted"
            ? "Deleted member accounts"
            : show_param === "active"
            ? "Active member accounts"
            : show_param === "inactive"
            ? "Inactive member accounts"
            : "All member accounts"}
        </h1>
      </Stack>
      <Spacer />
      <MemberTable members={data.members} leader={true} showGroup={false} />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/leader/members">
            <Stack column gap={14}>
              <Checkbox
                name="show"
                value=""
                type="radio"
                defaultChecked={!show_param || show_param === ""}
                disabled={submitting}
              >
                Show all member accounts
              </Checkbox>
              <Checkbox
                name="show"
                value="deleted"
                type="radio"
                defaultChecked={show_param === "deleted"}
                disabled={submitting}
              >
                Show only deleted member accounts
              </Checkbox>
              <Checkbox
                name="show"
                value="active"
                type="radio"
                defaultChecked={show_param === "active"}
                disabled={submitting}
              >
                Show only active accounts
              </Checkbox>
              <Checkbox
                name="show"
                value="inactive"
                type="radio"
                defaultChecked={show_param === "inactive"}
                disabled={submitting}
              >
                Show only inactive accounts
              </Checkbox>
              <Button
                prefix={submitting ? <Spinner /> : <Icons.Pass /> as any}
                size="small"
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
  const { supabase } = await supabaseClient(request);
  const show = new URL(request.url).searchParams.get("show");

  let query = supabase
    .from("member")
    .select("id,names,phone,email,idcard,gender,active,leader,group!group_id(name,id)")
    .eq("terminated", show === "deleted" ? true : false);

  if (show === "active" || show === "inactive") {
    query = query.eq(
      "active",
      show === "active" ? true : false,
    );
  }
  const { data, error } = await query;

  if (error) throw error;
  return {
    members: data,
  };
};

export default Members;
