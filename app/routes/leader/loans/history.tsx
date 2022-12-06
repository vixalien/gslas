import { LoaderFunction } from "@remix-run/node";
import { useLoaderData, useSearchParams } from "@remix-run/react";
import { useCallback, useState } from "react";

import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import Select from "~/components/molecules/select";
import Table from "~/components/organisms/table";
import {
  LoanWithInitiatorAndDeposits,
  useLeaderLoanColumns,
} from "~/components/templates/loan";

import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

export const useStatusMap = () => {
  const { _ } = useFluent();

  return new Map([
    ["all", _("all-many-filter")],
    ["not-yet-reviewed", _("not-yet-reviewed")],
    ["approved", _("approved")],
    ["rejected", _("rejected")],
  ]);
};

const LoanHistory = () => {
  const { _ } = useFluent();
  const loans = (useLoaderData<LoanWithInitiatorAndDeposits[] | null>() ??
    []) as LoanWithInitiatorAndDeposits[];
  const [searchparams] = useSearchParams([
    ["year", new Date().getFullYear().toString()],
    ["month", (new Date().getMonth() + 1).toString()],
  ]);

  const loanMembers = loans?.map((e) => e.initiator)
    .filter((e, i, a) => a.findIndex((v) => v.id === e.id) === i) ||
    [] as LoanWithInitiatorAndDeposits["initiator"][];

  const [members, setMembers] = useState<string[] | "all">("all");
  const [status, setStatus] = useState<
    "not-yet-reviewed" | "approved" | "rejected" | "all"
  >("all");

  const memberFilter = useCallback((rows: LoanWithInitiatorAndDeposits[]) => {
    if (members === "all" || members.includes("all") || members.length === 0) {
      return rows;
    }
    return rows.filter((e) => members.includes(e.initiator_id));
  }, [members]);

  const statusFilter = useCallback((rows: LoanWithInitiatorAndDeposits[]) => {
    switch (status) {
      case "all":
        return rows;
      case "not-yet-reviewed":
        return rows.filter((e) => e.reviewed === false);
      case "approved":
        return rows.filter((e) => e.reviewed === true && e.confirmed === true);
      case "rejected":
        return rows.filter((e) => e.reviewed === true && e.confirmed === false);
    }
  }, [status]);

  const loanColumns = useLeaderLoanColumns();

  const statusMap = useStatusMap();

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="loans" vars={{ capitalization: "uppercase" }}>
          <h1>Loans</h1>
        </T>
      </Stack>
      <Spacer y={0.5} />
      <form>
        <Stack row align="end" justify="flex-start" gap={12} wrap>
          <Select
            label={_("year")}
            name="year"
            size="small"
            width={100}
            options={Array.from(
              { length: 5 },
              (_, i) => (new Date().getFullYear() - i).toString(),
            ).map((e) => ({
              value: e,
              text: e,
            }))}
            defaultValue={searchparams.get("year")!}
          />
          <Select
            label={_("month")}
            name="month"
            size="small"
            width={100}
            options={Array.from(
              { length: 12 },
              (_, i) => (i + 1).toString(),
            ).map((e) => ({
              value: e,
              text: e,
            }))}
            defaultValue={searchparams.get("month")!}
          />
          <Button children={_("update")} size="small" />
        </Stack>
      </form>
      <Spacer block={0.5} />
      <Table
        columns={loanColumns}
        rows={loans ?? [] as any}
        filters={[memberFilter, statusFilter]}
      >
        <Stack row align="start" justify="flex-start" gap={12} wrap>
          <Select
            label={_("filter-by-member")}
            size="small"
            width={200}
            options={[
              { text: _("all-filter"), value: "all" },
              ...loanMembers.map((e) => ({
                text: e.names,
                value: e.id,
              })),
            ]}
            onChange={(e) => setMembers(e.currentTarget.value as any)}
          />
          <Select
            label={_("filter-by-status")}
            size="small"
            width={200}
            placeholder="Filter by status"
            options={Array.from(statusMap.keys()).map((e) => ({
              text: statusMap.get(e)!,
              value: e,
            }))}
            onChange={(e) => setStatus(e.currentTarget.value as any)}
            defaultValue="all"
          />
        </Stack>
        <Spacer block={0.5} />
      </Table>
    </Stack>
  );
};

export default LoanHistory;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);
  const searchparams = new URL(request.url).searchParams;
  const month = searchparams.get("month") ??
    (new Date().getMonth() + 1).toString();
  const year = searchparams.get("year") ?? new Date().getFullYear().toString();
  const gte = new Date(`${year}-${month}-01`).toISOString();
  const lte = new Date(
    `${year}-${month}-${
      new Date(
        parseInt(year),
        parseInt(month),
        0,
      ).getDate()
    }`,
  ).toISOString();

  const { data, error } = await supabase
    .from("loan")
    .select(
      "*,initiator:initiator_id(id,names,terminated),deposits:deposit (id,amount,created_at)",
    )
    .eq("group_id", user.group_id)
    .eq("deleted", false)
    .gte("created_at", gte)
    .lte("created_at", lte);

  if (error) throw error;

  return data;
};
