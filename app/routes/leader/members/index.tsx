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

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";
import { T, useFluent } from "~/lib/l10n";

const Members = () => {
  const data = useLoaderData<LoaderData>();
  const { _ } = useFluent();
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
            ? _("member-title", { filter: "deleted" })
            : show_param === "active"
            ? _("member-title", { filter: "active" })
            : show_param === "inactive"
            ? _("member-title", { filter: "inactive" })
            : _("member-title", { filter: "all" })}
        </h1>
      </Stack>
      <Spacer />
      <MemberTable members={data.members} leader={true} showGroup={false} />
      <Spacer />
      <details>
        <summary>
          <T id="show-advanced-options">
            <b>Show Advanced options</b>
          </T>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/leader/members">
            <Stack column gap={14}>
              <T id="show-member" vars={{ filter: "all" }}>
                <Checkbox
                  name="show"
                  value=""
                  type="radio"
                  defaultChecked={!show_param || show_param === ""}
                  disabled={submitting}
                >
                  Show all member accounts
                </Checkbox>
              </T>
              <T id="show-member" vars={{ filter: "deleted" }}>
                <Checkbox
                  name="show"
                  value="deleted"
                  type="radio"
                  defaultChecked={show_param === "deleted"}
                  disabled={submitting}
                >
                  Show only deleted member accounts
                </Checkbox>
              </T>
              <T id="show-member" vars={{ filter: "active" }}>
                <Checkbox
                  name="show"
                  value="active"
                  type="radio"
                  defaultChecked={show_param === "active"}
                  disabled={submitting}
                >
                  Show only active accounts
                </Checkbox>
              </T>
              <T id="show-member" vars={{ filter: "inactive" }}>
                <Checkbox
                  name="show"
                  value="inactive"
                  type="radio"
                  defaultChecked={show_param === "inactive"}
                  disabled={submitting}
                >
                  Show only inactive accounts
                </Checkbox>
              </T>
              <Button
                prefix={submitting ? <Spinner /> : <Icons.Pass /> as any}
                size="small"
              >
                {submitting ? _("updating") : _("update")}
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
  const user = await getAuthenticatedUser(request, supabase);
  const show = new URL(request.url).searchParams.get("show");

  let query = supabase
    .from("member")
    .select(
      "id,names,phone,email,idcard,gender,active,leader,group!group_id(name,id)",
    )
    .eq("group_id", user.group_id)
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
