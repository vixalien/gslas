import { Link } from "@remix-run/react";
import { matchSorter } from "match-sorter";
import { useCallback, useMemo, useState } from "react";
import { capitalize } from "written";

import BooleanIndicator from "~/components/atoms/boolean-indicator";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import { SearchInput } from "~/components/molecules/input";
import Switch from "~/components/molecules/switch";
import * as Menu from "~/components/organisms/menu";
import type { Column } from "~/components/organisms/table";
import Table from "~/components/organisms/table";
import { prettyDate } from "~/lib/date";

import type { Member, OptMember } from "../data";

export interface MemberTableProps {
  children: any;
}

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
export default MemberTable;

export const getMemberColumns = (showGroup: boolean) => {
  return [
    {
      header: "Names",
      accessor: "names",
      format: (name, member, details) => {
        if (details) return name;
        return (
          <Link
            className="text link-text"
            to={`/admin/members/${member.id}`}
          >
            {name}
          </Link>
        );
      },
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
      header: "ID Card No.",
      accessor: "idcard",
      numeral: true,
      format: (e) => e.toString(),
    },
    {
      header: "Gender",
      accessor: "gender",
      format: capitalize,
    },
    ...(showGroup
      ? [{
        header: "Group",
        accessor: "group",
        getValue(row: any) {
          return (
            <Link
              className="text link-text"
              to={`/admin/groups/${row.group!.id}`}
            >
              {row.group!.name}
            </Link>
          );
        },
      }]
      : []),

    {
      header: "Active",
      accessor: "active",
      format: BooleanIndicator(),
    },
    {
      header: "Registered At",
      accessor: "created_at",
      table: false,
      format: (d, _) => prettyDate(new Date(d), { msLong: true, ms: true }),
      numeral: true,
    },
    {
      header: "Deleted",
      accessor: "terminated",
      details: "present",
      table: false,
      format: BooleanIndicator(true),
    },
  ] as Column<OptMember<"id" | "name">>[];
};
