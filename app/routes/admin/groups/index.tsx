import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useCallback, useMemo, useState } from "react";
import { capitalize, uniq } from "lodash";
import { matchSorter } from "match-sorter";

import type { Tables } from "~/lib/supabase";
import { supabase } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Table from "~/components/organisms/table";
import Select from "~/components/molecules/select";
import Spacer from "~/components/atoms/spacer";
import * as Menu from "~/components/organisms/menu";
import Button from "~/components/molecules/button";
import Input, { SearchInput } from "~/components/molecules/input";
import Icons from "~/components/atoms/icons";
import Description from "~/components/molecules/description";

const Groups = () => {
  const data = useLoaderData<LoaderData>();
  const [district, setDistrict] = useState("all");
  const [search, setSearch] = useState("");

  const rows = useMemo(() => data.groups, [data.groups]);
  const districts = useMemo(
    () => uniq(data.groups.map((group) => group.district)),
    [data.groups],
  );

  const districtFilter = useCallback((groups: Group[]) => {
    if (district === "all") return groups;
    return groups.filter((group) => group.district === district);
  }, [district]);
  const searchFilter = useCallback((groups: Group[]) => {
    if (!search) return groups;
    return matchSorter(groups, search, { keys: ["name"] });
  }, [search]);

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
      <Description title="All groups">
        Page 1 of 1. Viewing {rows.length.toString()} of{" "}
        {rows.length.toString()}.
      </Description>
      <Table
        columns={[
          {
            header: "ID",
            accessor: "id",
            numeral: true,
          },
          {
            header: "Group name",
            accessor: "name",
          },
          {
            header: "Phone",
            accessor: "phone",
          },
          {
            header: "Email",
            accessor: "email",
          },
          {
            header: "District",
            accessor: "district",
          },
          {
            header: "Sector",
            accessor: "sector",
          },
          {
            header: "Cell",
            accessor: "cell",
          },
          {
            header: "Village",
            accessor: "village",
          },
          {
            header: "Province",
            accessor: "province",
          },
          {
            header: "Registered At",
            accessor: "created_at",
            format: (data) => {
              return new Date(data as string).toLocaleDateString("en-US");
            },
            numeral: true,
          },
        ]}
        rows={rows}
        filters={[districtFilter, searchFilter]}
        rowActions={(group) => {
          return (
            <Menu.Menu>
              <Menu.Item to={`/admin/groups/${group.id}`}>
                View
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
              console.log("value", e.target.value);
              setSearch(e.target.value);
            }}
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
            onChange={(e) => setDistrict(e!)}
          />
          <Button
            size="small"
            color="secondary"
            variant="inline"
            disabled={district === "all" && !search}
            onClick={() => {
              setSearch("");
              setDistrict("all");
            }}
          >
            Reset filters
          </Button>
        </Stack>
        <Spacer block={0.5} />
      </Table>
    </Stack>
  );
};

type Group = Pick<Tables["group"]["Row"], typeof fields[number]>;

interface LoaderData {
  groups: Group[];
}

const fields = [
  "id",
  "name",
  "district",
  "sector",
  "cell",
  "village",
  "province",
  "phone",
  "email",
  "created_at",
] as const;

export const loader: LoaderFunction = async () => {
  const { data, error } = await supabase
    .from("group")
    .select(fields.join(","));
  if (error) throw error;
  return {
    groups: data,
  };
};

export default Groups;
