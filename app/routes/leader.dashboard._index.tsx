import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyNumber } from "written";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Text from "~/components/atoms/text";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { StatusCards } from "~/components/organisms/card";
import { count } from "~/lib/db";

import { T, useFluent } from "~/lib/l10n";

import { getAuthenticatedUser, supabaseClient } from "~/lib/supabase";

const WithWarning = (
  { text, showIcon = true }: { text: string; showIcon?: boolean },
) => {
  return (
    <Stack row>
      {showIcon
        ? (
          <span style={{ color: "var(--warning-color-dark)" }}>
            <Icons.Warn />
          </span>
        )
        : null}
      <span>
        {text}
      </span>
    </Stack>
  );
};

const Admin = () => {
  const { count, contributions, loans } = useLoaderData<LoaderData>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 1300 }}>
      <T id="leader-dashboard">
        <Text tag="h1">Group Leader Dashboard</Text>
      </T>
      <Spacer />
      <T id="info-text" vars={{ entity: "member" }}>
        <Description title={_("members")}>
          Information about members
        </Description>
      </T>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.activeMembers),
            subtitle: _("active-members"),
            link: _("view-all-active-members"),
            to: "/leader/members?show=active",
          },
          {
            title: prettyNumber(count.inActiveMembers),
            subtitle: <WithWarning text={_("inactive-members")} />,
            link: _("view-all-inactive-members"),
            to: "/leader/members/?show=inactive",
          },
        ]}
      />
      <Spacer />
      <Description title={_("contributions", { capitalization: "uppercase" })}>
        <T id="info-text" vars={{ entity: "contribution" }}>
          <p>Information about contributions</p>
        </T>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <T id="contributions">
            <Button
              to="/leader/contributions"
              prefix={<Icons.Info />}
              size="small"
            >
              Contributions
            </Button>
          </T>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(contributions.newer),
            subtitle: (
              <WithWarning text={_("contribution-state", { state: "new" })} />
            ),
          },
          {
            title: prettyNumber(contributions.updated),
            subtitle: (
              <WithWarning
                text={_("contribution-state", { state: "updated" })}
              />
            ),
          },
          {
            title: prettyNumber(contributions.this_month),
            subtitle: _("contributions-this-month"),
          },
        ]}
      />
      <Spacer />
      <Description title={_("loans", { capitalization: "uppercase" })}>
        <T id="info-text" vars={{ entity: "loan" }}>
          <p>Information about loans</p>
        </T>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <T id="loans">
            <Button
              to="/leader/loans"
              prefix={<Icons.Info />}
              size="small"
            >
              Loans
            </Button>
          </T>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(loans.newer),
            subtitle: <WithWarning text={_("loan-state", { state: "new" })} />,
          },
          {
            title: prettyNumber(loans.updated),
            subtitle: (
              <WithWarning text={_("loan-state", { state: "updated" })} />
            ),
          },
          {
            title: prettyNumber(loans.this_month),
            subtitle: _("loans-this-month"),
          },
        ]}
      />
    </div>
  );
};

export default Admin;

// const select = async (table: string, statement: string) => {
//   const { data, error } = await supabase
//     .from(table)
//     .select(statement);
//   if (error) throw error;
//   return data;
// };

interface LoaderData {
  count: {
    groups: number;
    activeMembers: number;
    inActiveMembers: number;
  };
  contributions: {
    newer: number;
    updated: number;
    this_month: number;
  };
  loans: {
    newer: number;
    updated: number;
    this_month: number;
  };
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const user = await getAuthenticatedUser(request, supabase);

  return {
    count: {
      activeMembers: await count(supabase, "member", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("active", true)
          .eq("terminated", false)),
      inActiveMembers: await count(supabase, "member", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("active", false)
          .eq("terminated", false)),
    },
    contributions: {
      newer: await count(supabase, "contribution", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("reviewed", false)
          .eq("deleted", false)),
      updated: await count(supabase, "contribution", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("reviewed", true)
          .eq("needs_review", true)
          .eq("deleted", false)),
      this_month: await count(
        supabase,
        "contribution",
        (q) =>
          q.eq("group_id", user.group_id)
            .lt("created_at", new Date().toISOString())
            .gte(
              "created_at",
              new Date(new Date().setMonth(new Date().getMonth() - 1))
                .toISOString(),
            )
            .eq("deleted", false)
            .eq("reviewed", true)
            .eq("needs_review", false),
      ),
    },
    loans: {
      newer: await count(supabase, "loan", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("reviewed", false)
          .eq("deleted", false)),
      updated: await count(supabase, "loan", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("reviewed", true)
          .eq("needs_review", true)
          .eq("deleted", false)),
      this_month: await count(
        supabase,
        "loan",
        (q) =>
          q.eq("group_id", user.group_id)
            .lt("created_at", new Date().toISOString())
            .gte(
              "created_at",
              new Date(new Date().setMonth(new Date().getMonth() - 1))
                .toISOString(),
            )
            .eq("deleted", false)
            .eq("reviewed", true)
            .eq("needs_review", false),
      ),
    },
  } as LoaderData;
};
