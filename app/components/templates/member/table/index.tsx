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
import { useFluent } from "~/lib/l10n";
import { OrBlankComponent } from "~/lib/util/string";

import type { MemberWithGroup, MemberWithOptGroup } from "../data";

export interface MemberTableProps {
  children: any;
}

export const MemberTable = ({ members, showGroup = true, leader = false }: {
  members: MemberWithGroup[];
  showGroup?: boolean;
  leader?: boolean;
}) => {
  const [search, setSearch] = useState("");
  const [activated, setActivated] = useState<"all" | true | false>("all");

  const rows = useMemo(() => members, [members]) as MemberWithGroup[];

  const searchFilter = useCallback((members: MemberWithGroup[]) => {
    if (!search) return members;
    return matchSorter(members, search, { keys: ["names"] });
  }, [search]);

  const activatedFilter = useCallback((members: MemberWithGroup[]) => {
    if (activated === "all") return members;
    return members.filter((member) => member.active === activated);
  }, [activated]);

  const memberColumns = useMemberColumns(showGroup, leader);

  return (
    <>
      <Table
        sortable
        keyColumn="id"
        columns={memberColumns}
        rows={rows}
        filters={[searchFilter, activatedFilter]}
        defaultRows={5}
        rowActions={(member) => {
          return (
            <Menu.Menu>
              <Menu.Item
                to={`/supervisor/members/${member.id}`}
                prefix={<Icons.Show />}
              >
                View
              </Menu.Item>
              <Menu.Item
                to={`/supervisor/members/${member.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Menu.Item>
              <Menu.Item
                to={`/supervisor/members/${member.id}/delete`}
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

interface GetMemberColumnsProps {
  showGroup?: boolean;
  showLinks?: boolean;
  profile?: boolean;
}

export const useMemberColumns = (
  data?: boolean | GetMemberColumnsProps,
  leader = false,
) => {
  const props: GetMemberColumnsProps = {};
  if (typeof data === "boolean") props.showGroup = data;
  if (typeof data === "object") Object.assign(props, data);

  const { _ } = useFluent();

  const a = leader ? "leader" : "supervisor";

  return [
    {
      header: _("names"),
      accessor: "names",
      format: (name, member, details) => {
        if (details) return name;
        return (
          <Link
            className="text link-text"
            to={`/${a}/members/${member.id}`}
          >
            {name}
          </Link>
        );
      },
    },
    {
      header: _("phone"),
      accessor: "phone",
    },
    {
      header: _("email"),
      accessor: "email",
      format: OrBlankComponent(),
    },
    {
      header: _("idcard"),
      accessor: "idcard",
      numeral: true,
      format: (e) => e.toString(),
    },
    {
      header: _("gender"),
      accessor: "gender",
      format: capitalize,
    },
    ...((props.showGroup)
      ? [{
        header: _("group"),
        accessor: "group",
        getValue(row: any) {
          if (props.showLinks === false) return row.group!.name;
          return (
            <Link
              className="text link-text"
              to={`/${a}/groups/${row.group!.id}`}
            >
              {row.group!.name}
            </Link>
          );
        },
      }]
      : []),
    ...(leader
      ? [
        {
          header: "Group Leader",
          accessor: "leader",
          format: BooleanIndicator(),
        },
      ]
      : []),
    {
      header: _("registered-at"),
      accessor: "created_at",
      table: false,
      format: (d, _) => prettyDate(new Date(d), { msLong: true, ms: true }),
      numeral: true,
    },
    ...(props.profile ? [] : [{
      header: _("active"),
      accessor: "active",
      format: BooleanIndicator(),
    }, {
      header: _("deleted"),
      accessor: "terminated",
      details: "present",
      table: false,
      format: BooleanIndicator(true),
    }]),
  ] as Column<MemberWithOptGroup<"id" | "name">>[];
};
