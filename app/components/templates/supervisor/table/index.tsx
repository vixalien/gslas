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

import type { Supervisor } from "../data";

export interface SupervisorTableProps {
  supervisors: Supervisor[];
  leader?: boolean;
  supervisor?: boolean;
}

export const SupervisorTable = (
  { supervisors, leader = false, supervisor = false }: SupervisorTableProps,
) => {
  const [search, setSearch] = useState("");
  const [activated, setActivated] = useState<"all" | true | false>("all");

  const rows = useMemo(() => supervisors, [supervisors]) as Supervisor[];

  const searchFilter = useCallback((supervisors: Supervisor[]) => {
    if (!search) return supervisors;
    return matchSorter(supervisors, search, { keys: ["names"] });
  }, [search]);

  const activatedFilter = useCallback((supervisors: Supervisor[]) => {
    if (activated === "all") return supervisors;
    return supervisors.filter((supervisor) => supervisor.active === activated);
  }, [activated]);

  const supervisorColumns = useSupervisorColumns(true);

  return (
    <>
      <Table
        sortable
        keyColumn="id"
        columns={supervisorColumns}
        rows={rows}
        filters={[searchFilter, activatedFilter]}
        defaultRows={5}
        empty={search
          ? "Your search didn't match any supervisors"
          : "No supervisors"}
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
export default SupervisorTable;

interface GetSupervisorColumnsProps {
  showLinks?: boolean;
  profile?: boolean;
}

export const useSupervisorColumns = (
  data?: boolean | GetSupervisorColumnsProps,
) => {
  const props: GetSupervisorColumnsProps = {};
  if (typeof data === "object") Object.assign(props, data);

  const { _ } = useFluent();

  const a = "supervisor";

  return [
    {
      header: _("names"),
      accessor: "names",
      format: (name, supervisor, details) => {
        if (details) return name;
        return (
          <Link
            className="text link-text"
            to={`/${a}/supervisors/${supervisor.id}`}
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
    {
      header: _("registered-at"),
      accessor: "created_at",
      table: false,
      format: (d, _) => prettyDate(new Date(d), { msLong: true, ms: true }),
      numeral: true,
    },
    ...(props.profile ? [] : [
      {
        header: _("admin"),
        accessor: "admin",
        format: BooleanIndicator(),
      },
      {
        header: _("active"),
        accessor: "active",
        format: BooleanIndicator(),
      },
    ]),
    {
      header: _("deleted"),
      accessor: "terminated",
      details: "present",
      table: false,
      format: BooleanIndicator(true),
    },
  ] as Column<Supervisor>[];
};
