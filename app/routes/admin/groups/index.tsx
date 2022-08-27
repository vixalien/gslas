import type { LoaderFunction } from "@remix-run/node";
import {
  Form,
  useLoaderData,
  useSearchParams,
  useTransition,
} from "@remix-run/react";
import { capitalize, uniq } from "lodash";
import { matchSorter } from "match-sorter";
import { useCallback, useMemo, useState } from "react";

import type { Tables } from "~/lib/supabase";
import { supabase } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Table from "~/components/organisms/table";
import Select from "~/components/molecules/select";
import Spacer from "~/components/atoms/spacer";
import * as Menu from "~/components/organisms/menu";
import Button from "~/components/molecules/button";
import { SearchInput } from "~/components/molecules/input";
import Icons from "~/components/atoms/icons";
import { groupColumns, groupFields } from "~/structured/groups";
import Checkbox from "~/components/atoms/checkbox";
import Spinner from "~/components/atoms/spinner";
import Card from "~/components/organisms/card";

export const GroupsTable = ({ groups }: { groups: Group[] }) => {
  const rows = useMemo(() => groups, [groups]);

  const [province, setProvince] = useState("all");
  const [district, setDistrict] = useState("all");
  const [search, setSearch] = useState("");

  const provinces = useMemo(() => {
    return uniq(groups.map((group) => group.province));
  }, [groups, province]);

  const districts = useMemo(
    () => {
      const districts = uniq(
        groups
          .filter((group) => {
            if (province === "all") return true;
            return group.province === province;
          })
          .map((group) => group.district),
      );
      if (!districts.includes(district)) setDistrict("all");
      return districts;
    },
    [groups, province],
  );

  const provinceFilter = useCallback((groups: Group[]) => {
    if (province === "all") return groups;
    return groups.filter((group) => group.province === province);
  }, [province]);

  const districtFilter = useCallback((groups: Group[]) => {
    if (district === "all") return groups;
    return groups.filter((group) => group.district === district);
  }, [district]);

  const searchFilter = useCallback((groups: Group[]) => {
    if (!search) return groups;
    return matchSorter(groups, search, { keys: ["name"] });
  }, [search]);

  return (
    <Table
      sortable
      keyColumn="id"
      columns={groupColumns}
      rows={rows}
      filters={[districtFilter, searchFilter, provinceFilter]}
      defaultRows={5}
      rowActions={(group) => {
        return (
          <Menu.Menu>
            <Menu.Item
              to={`/admin/groups/${group.id}`}
              prefix={<Icons.Show />}
            >
              View
            </Menu.Item>
            <Menu.Item
              to={`/admin/groups/${group.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Menu.Item>
            <Menu.Item
              to={`/admin/groups/${group.id}/delete`}
              prefix={<Icons.Delete />}
            >
              Delete
            </Menu.Item>
          </Menu.Menu>
        );
      }}
      empty={search ? "Your search didn't match any groups" : "No groups"}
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
        <Select
          placeholder="Provinces"
          size="small"
          width={200}
          options={[
            { text: "All Provinces", value: "all" },
            ...(provinces.map((province) => {
              return {
                text: capitalize(province),
                value: province,
              };
            })),
          ]}
          defaultValue={province}
          onChange={(e) => e && setProvince(e)}
        />
        <Select
          placeholder="District"
          size="small"
          width={200}
          options={[
            { text: "All Districts", value: "all" },
            ...(districts.map((district) => {
              return {
                text: capitalize(district),
                value: district,
              };
            })),
          ]}
          defaultValue={district}
          onChange={(e) => e && setDistrict(e!)}
        />
        <Button
          size="small"
          color="secondary"
          variant="inline"
          disabled={(province === "all" && district === "all" && !search) ??
            undefined}
          onClick={() => {
            setSearch("");
            setDistrict("all");
            setProvince("all");
          }}
        >
          Reset filters
        </Button>
      </Stack>
      <Spacer block={0.5} />
    </Table>
  );
};

const Groups = () => {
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
        <h1>Groups</h1>
        <Button
          to="/admin/groups/new"
          prefix={<Icons.PlusInline />}
          size="small"
        >
          New Group
        </Button>
      </Stack>
      <Spacer />
      <GroupsTable groups={data.groups} />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/admin/groups">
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

type Group = Pick<Tables["group"]["Row"], typeof groupFields[number]>;

interface LoaderData {
  groups: Group[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const terminated = new URL(request.url).searchParams.has("show_deleted");

  const { data, error } = await supabase
    .from("group")
    .select(groupFields.join(","))
    .eq("terminated", terminated);

  if (error) throw error;
  return {
    groups: data,
  };
};

export default Groups;
