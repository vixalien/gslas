import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useCallback, useMemo, useState } from "react";
import { capitalize, uniq } from "lodash";

import type { Tables } from "~/lib/supabase";
import { supabase } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Table from "~/components/organisms/table";
import Select from "~/components/molecules/select";
import Spacer from "~/components/atoms/spacer";
import * as Menu from "~/components/organisms/menu";

const Groups = () => {
  const data = useLoaderData<LoaderData>();
  const [district, setDistrict] = useState("all");

  const rows = useMemo(() => data.groups, [data.groups]);
  const districts = useMemo(
    () => uniq(data.groups.map((group) => group.district)),
    [data.groups],
  );

  const districtFilter = useCallback((groups: Group[]) => {
    if (district === "all") return groups;
    return groups.filter((group) => group.district === district);
  }, [district]);

  return (
    <Stack column align="stretch">
      <h1>Groups</h1>
      <Table
        columns={[
          {
            header: "ID",
            accessor: "id",
            numeral: true,
          },
          {
            header: "Name",
            accessor: "name",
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
            header: "Phone",
            accessor: "phone",
          },
          {
            header: "Created At",
            accessor: "created_at",
            format: (data) => {
              return new Date(data as string).toLocaleDateString();
            },
            numeral: true,
          },
        ]}
        rows={rows}
        filters={[districtFilter]}
        rowActions={(group) => {
          return (
            <Menu.Menu>
              <Menu.Item to={`/admin/groups/${group.id}`}>
                View
              </Menu.Item>
            </Menu.Menu>
          );
        }}
      >
        <Stack row align="start" justify="flex-start">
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
