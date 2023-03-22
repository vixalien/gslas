import { Link } from "@remix-run/react";
import { uniq } from "lodash";
import { matchSorter } from "match-sorter";
import { useCallback, useMemo, useState } from "react";
import { capitalize } from "written";
import BooleanIndicator from "~/components/atoms/boolean-indicator";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { SearchInput } from "~/components/molecules/input";
import Select from "~/components/molecules/select";
import * as Menu from "~/components/organisms/menu";
import type { Column } from "~/components/organisms/table";
import Table from "~/components/organisms/table";
import { prettyDate } from "~/lib/date";
import { csv_url } from "~/lib/json2csv";
import { useFluent } from "~/lib/l10n";
import { GroupWithMemberIds } from "../../member";

import type { Group } from "../data";

export const useGroupColumns: (
  { partner }?: { partner?: boolean },
) => Column[] = ({ partner } = {}) => {
  const { _ } = useFluent();
  const to = partner ? "partner/groups" : "supervisor/groups";

  return [
    {
      header: "ID",
      accessor: "id",
      numeral: true,
    },
    {
      header: _("group-name"),
      accessor: "name",
      format: (name, group, details) => {
        if (details) return name;
        return (
          <Link
            className="text text-link"
            to={`/${to}/${group.id}`}
          >
            {name}
          </Link>
        );
      },
    },
    {
      header: _("members"),
      accessor: "members",
      getValue(row) {
        return row.members.length;
      },
    },
    {
      header: _("phone"),
      accessor: "phone",
    },
    {
      header: _("email"),
      accessor: "email",
    },
    {
      header: _("country"),
      accessor: "country",
    },
    {
      header: _("province"),
      accessor: "province",
    },
    {
      header: _("district"),
      accessor: "district",
    },
    {
      header: _("sector"),
      accessor: "sector",
    },
    {
      header: _("cell"),
      accessor: "cell",
    },
    {
      header: _("village"),
      accessor: "village",
    },
    {
      header: _("registered-at"),
      accessor: "created_at",
      table: false,
      format: (d, _) => prettyDate(new Date(d), { msLong: true, ms: true }),
      numeral: true,
    },
    {
      header: _("established-at"),
      accessor: "established",
      table: false,
      format: (d, _) =>
        d ? prettyDate(new Date(d), { msLong: true, ms: true }) : "(Blank)",
      numeral: true,
    },
    {
      header: _("last-payout-date"),
      accessor: "last_payout",
      table: false,
      format: (d, _) =>
        d ? prettyDate(new Date(d), { msLong: true, ms: true }) : "(Blank)",
      numeral: true,
    },
    {
      header: _("next-payout-date"),
      accessor: "next_payout",
      table: false,
      format: (d, _) =>
        d ? prettyDate(new Date(d), { msLong: true, ms: true }) : "(Blank)",
      numeral: true,
    },
    {
      header: _("shareouts"),
      accessor: "shareouts",
      table: false,
      format: (d) => d.toString(),
      numeral: true,
    },
    {
      header: _("deleted"),
      accessor: "terminated",
      details: "present",
      table: false,
      format: BooleanIndicator(true),
    },
  ];
};

export const GroupsTable = (
  { groups, partner }: { groups: GroupWithMemberIds[]; partner?: boolean },
) => {
  const groupColumns = useGroupColumns({ partner });

  const rows = useMemo(() => groups, [groups]);

  const [province, setProvince] = useState("all");
  const [district, setDistrict] = useState("all");
  const [search, setSearch] = useState("");

  const provinces = useMemo(() => {
    return uniq(groups.map((group) => group.province));
  }, [groups]);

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
    [groups, province, district],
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

  const filters = [districtFilter, searchFilter, provinceFilter];

  const filteredGroupCount = filters.reduce(
    (groups, filter) => (filter as any)(groups as Group[]),
    groups,
  ).length;

  const to = partner ? "partner/groups" : "supervisor/groups";

  return (
    <Table
      sortable
      keyColumn="id"
      columns={groupColumns}
      rows={rows}
      filters={filters}
      defaultRows={5}
      rowActions={partner ? undefined : (group) => {
        return (
          <Menu.Menu>
            <Menu.Item
              to={`/${to}/${group.id}`}
              prefix={<Icons.Show />}
            >
              View
            </Menu.Item>
            <Menu.Item
              to={`/${to}/${group.id}/edit`}
              prefix={<Icons.Edit />}
            >
              Edit
            </Menu.Item>
            <Menu.Item
              to={`/${to}/${group.id}/delete`}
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
          onChange={(e) => setProvince(e.currentTarget.value)}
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
          onChange={(e) => setDistrict(e.currentTarget.value)}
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
      <Spacer />
      <Stack row align="start" justify="flex-start" gap={12} wrap>
        <Button
          size="small"
          variant="inline"
          to={csv_url(
            groups.map((group) => {
              return { ...group, members: group.members.length + 1 };
            }),
            {
              omit: ["terminated"],
            },
          ) ?? ""}
          // to="https://text/plain;base64,SGVsbG8sIFdvcmxkIQ=="
          download="groups.csv"
          external={true}
        >
          Export CSV
        </Button>
      </Stack>
      <Spacer block={0.5} />
      <p>
        Showing {filteredGroupCount} groups.
      </p>
      <Spacer block={0.5} />
    </Table>
  );
};
