import type { LoaderFunction } from "@remix-run/node";
import {
  Form,
  Link,
  useLoaderData,
  useSearchParams,
  useTransition,
} from "@remix-run/react";
import { useCallback, useMemo, useState } from "react";
import { matchSorter } from "match-sorter";

import { supabase } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Table from "~/components/organisms/table";
import Spacer from "~/components/atoms/spacer";
import * as Menu from "~/components/organisms/menu";
import Button from "~/components/molecules/button";
import { SearchInput } from "~/components/molecules/input";
import Icons from "~/components/atoms/icons";
import Switch from "~/components/molecules/switch";

import { getMemberColumns, Member } from "~/structured/members";
import Checkbox from "~/components/atoms/checkbox";
import Card from "~/components/organisms/card";
import Spinner from "~/components/atoms/spinner";

export const MemberTable = ({ members, showGroup = true }: {
  members: Member[];
  showGroup?: boolean;
}) => {
  const [search, setSearch] = useState("");
  const [activated, setActivated] = useState<"all" | true | false>("all");

  const rows = useMemo(() => members, [members]) as Member[];

  const searchFilter = useCallback((members: Member[]) => {
    if (!search) return members;
    return matchSorter(members, search, { keys: ["names"] });
  }, [search]);

  const activatedFilter = useCallback((members: Member[]) => {
    if (activated === "all") return members;
    return members.filter((member) => member.active === activated);
  }, [activated]);

  return (
    <>
      <Table
        sortable
        keyColumn="id"
        columns={getMemberColumns(showGroup)}
        rows={rows}
        filters={[searchFilter, activatedFilter]}
        defaultRows={5}
        rowActions={(member) => {
          return (
            <Menu.Menu>
              <Menu.Item
                to={`/admin/members/${member.id}`}
                prefix={<Icons.Show />}
              >
                View
              </Menu.Item>
              <Menu.Item
                to={`/admin/members/${member.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Menu.Item>
              <Menu.Item
                to={`/admin/members/${member.id}/delete`}
                prefix={<Icons.Delete />}
              >
                Delete
              </Menu.Item>
            </Menu.Menu>
          );
        }}
        empty={search ? "Your search didn't match any members" : "No members"}
      >
        <Stack row align="start" justify="flex-start" gap={12} wrap>
          <SearchInput
            width={200}
            placeholder="Search"
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
          <Switch
            items={[
              {
                name: "All",
                value: "all",
              },
              {
                name: "Active",
                value: "true",
              },
              {
                name: "Inactive",
                value: "false",
              },
            ]}
            size="small"
            active={activated === false
              ? "false"
              : activated === true
              ? "true"
              : "all"}
            onChange={(value) => {
              setActivated(
                value === "false" ? false : value === "true" ? true : "all",
              );
            }}
          />
        </Stack>
        <Spacer block={0.5} />
      </Table>
    </>
  );
};

const Members = () => {
  const data = useLoaderData<LoaderData>();
  const [searchParams] = useSearchParams();
  const transition = useTransition();
  const submitting = transition.state === "submitting";

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <h1>Members</h1>
      </Stack>
      <Spacer />
      <MemberTable members={data.members} />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/admin/members">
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
  members: Member[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const terminated = new URL(request.url).searchParams.has("show_deleted");

  const { data, error } = await supabase
    .from("member")
    .select("id,names,phone,email,idcard,gender,active,group!group_id(name,id)")
    .eq("terminated", terminated);

  if (error) throw error;
  return {
    members: data,
  };
};

export default Members;
