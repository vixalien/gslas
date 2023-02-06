import { Link } from "@remix-run/react";
import _ from "lodash";
import { matchSorter } from "match-sorter";
import { useCallback, useMemo, useState } from "react";
import { capitalize } from "written";

import {
  BooleanIndicatorComponent,
} from "~/components/atoms/boolean-indicator";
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
  members: MemberWithGroup[];
  showGroup?: boolean;
  leader?: boolean;
  supervisor?: boolean;
  partner?: boolean;
}

export const MemberTable = (
  {
    members,
    showGroup = true,
    leader = false,
    supervisor = false,
    partner = false,
  }: MemberTableProps,
) => {
  const { _ } = useFluent();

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

  const memberColumns = useMemberColumns(
    showGroup,
    leader,
    supervisor,
    partner,
  );

  const filters = [searchFilter, activatedFilter];

  const filteredMemberCount = filters.reduce(
    (members, filter) => (filter as any)(members as MemberWithGroup[]),
    members,
  ).length;

  return (
    <>
      <Table
        sortable
        keyColumn="id"
        columns={memberColumns}
        rows={rows}
        filters={filters}
        defaultRows={5}
        empty={search ? _("empty-member-search") : _("no-members")}
      >
        <Stack row align="start" justify="flex-start" gap={12} wrap>
          <SearchInput
            width={200}
            placeholder={_("search")}
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
          <Switch
            items={[
              {
                name: _("all-filter"),
                value: "all",
              },
              {
                name: _("active-filter"),
                value: "true",
              },
              {
                name: _("inactive-filter"),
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
        <p>
          Showing {filteredMemberCount} members.
        </p>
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
  supervisor = false,
  partner = false,
) => {
  const props: GetMemberColumnsProps = {};
  if (typeof data === "boolean") props.showGroup = data;
  if (typeof data === "object") Object.assign(props, data);

  const { _ } = useFluent();

  const a = leader ? "leader" : partner ? "partner" : "supervisor";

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
      header: _("gender"),
      accessor: "gender",
      format: (value: string) => {
        switch (value) {
          case "male":
            return _("male");
          case "female":
            return _("female");
          case "other":
            return _("other");
          default:
            return capitalize(value);
        }
      },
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
    {
      header: _("group-leader"),
      accessor: "leader",
      format: (value: string) => <BooleanIndicatorComponent value={value} />,
    },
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
      format: (value: string) => <BooleanIndicatorComponent value={value} />,
    }, {
      header: _("deleted"),
      accessor: "terminated",
      details: "present",
      table: false,
      format: (value: string) => (
        <BooleanIndicatorComponent value={value} reversed={true} />
      ),
    }]),
    {
      header: _("joined"),
      accessor: "joined",
      format: (d, _) =>
        d ? prettyDate(new Date(d), { msLong: true, ms: true }) : "(Blank)",
    },
    {
      header: _("country"),
      accessor: "country",
      format: OrBlankComponent(),
    },
    {
      header: _("province"),
      accessor: "province",
      format: OrBlankComponent(),
    },
    {
      header: _("district"),
      accessor: "district",
      format: OrBlankComponent(),
    },
    {
      header: _("sector"),
      accessor: "sector",
      format: OrBlankComponent(),
    },
    {
      header: _("cell"),
      accessor: "cell",
      format: OrBlankComponent(),
    },
    {
      header: _("village"),
      accessor: "village",
      format: OrBlankComponent(),
    },
  ] as Column<MemberWithOptGroup<"id" | "name">>[];
};
