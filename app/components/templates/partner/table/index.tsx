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

import type { Partner } from "../data";

export interface PartnerTableProps {
  partners: Partner[];
  leader?: boolean;
  partner?: boolean;
}

export const PartnerTable = (
  { partners, leader = false, partner = false }: PartnerTableProps,
) => {
  const [search, setSearch] = useState("");
  const [activated, setActivated] = useState<"all" | true | false>("all");

  const rows = useMemo(() => partners, [partners]) as Partner[];

  const searchFilter = useCallback((partners: Partner[]) => {
    if (!search) return partners;
    return matchSorter(partners, search, { keys: ["names"] });
  }, [search]);

  const activatedFilter = useCallback((partners: Partner[]) => {
    if (activated === "all") return partners;
    return partners.filter((partner) => partner.active === activated);
  }, [activated]);

  const partnerColumns = usePartnerColumns(true);

  return (
    <>
      <Table
        sortable
        keyColumn="id"
        columns={partnerColumns}
        rows={rows}
        filters={[searchFilter, activatedFilter]}
        defaultRows={5}
        empty={search
          ? "Your search didn't match any partners"
          : "No partners"}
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
export default PartnerTable;

interface GetPartnerColumnsProps {
  showLinks?: boolean;
  profile?: boolean;
}

export const usePartnerColumns = (
  data?: boolean | GetPartnerColumnsProps,
) => {
  const props: GetPartnerColumnsProps = {};
  if (typeof data === "object") Object.assign(props, data);

  const { _ } = useFluent();

  const a = "partner";

  return [
    {
      header: _("names"),
      accessor: "names",
      format: (name, partner, details) => {
        if (details) return name;
        return (
          <Link
            className="text link-text"
            to={`/${a}/partners/${partner.id}`}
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
  ] as Column<Partner>[];
};
