import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { prettyNumber } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { StatusCards } from "~/components/organisms/card";
import Table from "~/components/organisms/table";
import {
  DepositWithInitiatorAndLoan,
  useDepositColumns,
} from "~/components/templates/deposit";

import { count } from "~/lib/db";
import { T, useFluent } from "~/lib/l10n";
import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

interface LoaderData {
  newer: DepositWithInitiatorAndLoan[];
  updated: DepositWithInitiatorAndLoan[];
  this_month: number;
}

const Deposits = () => {
  const { _ } = useFluent();
  const { this_month, newer, updated } = useLoaderData<LoaderData>();

  const columns = useDepositColumns({ status: false });

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <T id="deposits" vars={{ capitalization: "uppercase" }}>
          <h1>Deposits</h1>
        </T>
        <Spacer y={0.5} />

        <Stack direction="row" gap={8}>
          <T id="history">
            <Button
              to="/leader/deposits/history"
              prefix={<Icons.Calendar />}
              variant="inline"
              size="small"
            >
              History
            </Button>
          </T>
        </Stack>

        <Spacer y={0.5} />
      </Stack>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(newer.length),
            subtitle: _("deposit-state", { state: "new" }),
          },
          {
            title: prettyNumber(updated.length),
            subtitle: _("deposit-state", { state: "updated" }),
          },
          {
            title: prettyNumber(this_month),
            subtitle: _("deposits-this-month"),
          },
        ]}
      />
      <Spacer />
      <T id="deposit-state" vars={{ state: "new" }}>
        <h3>New deposits</h3>
      </T>
      <Table
        keyColumn="id"
        columns={columns}
        rows={newer}
        empty="Nothing"
      />
      <Spacer />
      <T id="deposit-state" vars={{ state: "updated" }}>
        <h3>Updated deposits</h3>
      </T>
      <Table
        keyColumn="id"
        columns={columns}
        rows={updated}
        empty="Nothing"
      />
    </Stack>
  );
};

export default Deposits;

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  let { data, error } = await supabase
    .from("deposit")
    .select(
      "*,member!deposit_initiator_id_fkey(id,names,terminated,group_id),loan:loan_id(id,amount,name)",
    )
    // .not("member", "is", null)
    .eq("member.group_id", user.group_id)
    .eq("deleted", false)
    .eq("member.terminated", false);

  // @ts-expect-error
  data = data?.filter((c) => c.member !== null);

  if (error) throw error;

  return {
    newer: data?.filter((c) => c.confirmed === null) as any,
    updated: data?.filter((c) =>
      c.confirmed !== false && c.needs_review === true
    ) as any,
    this_month: await count(
      supabase,
      "deposit",
      (q) =>
        q.eq("member.group_id", user.group_id)
          .lt("created_at", new Date().toISOString())
          .gte(
            "created_at",
            new Date(new Date().setMonth(new Date().getMonth() - 1))
              .toISOString(),
          )
          .eq("member.terminated", false)
          .eq("loan.deleted", false)
          .eq("deleted", false)
          .not("confirmed", "is", null)
          .eq("needs_review", false),
      "*,member:initiator_id(group_id,terminated),loan:loan_id(id,amount,name)",
    ) as any,
  } as LoaderData;
};
