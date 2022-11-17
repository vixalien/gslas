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
import { Contribution } from "~/components/templates/contribution";
import { Member } from "~/components/templates/member";
import { count } from "~/lib/db";

import { T, useFluent } from "~/lib/l10n";

import { getAuthenticatedUser, supabase } from "~/lib/supabase";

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
        <Text tag="h2">Group Leader Dashboard</Text>
      </T>
      <Spacer />
      <Description title="Members">
        Information about members
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.activeMembers),
            subtitle: "Active Members",
            link: "View all active members",
            to: "/leader/members?active",
          },
          {
            title: prettyNumber(count.inActiveMembers),
            subtitle: <WithWarning text="Inactive Members" />,
            link: "View all inactive members",
            to: "/leader/members/?inactive",
          },
        ]}
      />
      <Spacer />
      <Description title="Contributions">
        <p>Information about contributions</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/leader/contributions"
            prefix={<Icons.Info />}
            size="small"
          >
            Contributions
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(contributions.newer),
            subtitle: <WithWarning text="New contributions" />,
          },
          {
            title: prettyNumber(contributions.updated),
            subtitle: <WithWarning text="Updated contributions" />,
          },
          {
            title: prettyNumber(contributions.this_month),
            subtitle: "Contributions this month",
          },
          {
            title: "2,234,234 RWF",
            subtitle: "Contributed money this month",
          },
        ]}
      />
      <Spacer />
      <Description title="Loans">
        <p>Information about loans</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/leader/loans"
            prefix={<Icons.Info />}
            size="small"
          >
            Loans
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(loans.newer),
            subtitle: <WithWarning text="New loans" />,
          },
          {
            title: prettyNumber(loans.updated),
            subtitle: <WithWarning text="Updated loans" />,
          },
          {
            title: prettyNumber(loans.this_month),
            subtitle: "Loans this month",
          },
          {
            title: "693,485 RWF",
            subtitle: "Lent money this month",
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
  const user = await getAuthenticatedUser(request);

  return {
    count: {
      activeMembers: await count("member", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("active", true)),
      inActiveMembers: await count("member", (q) =>
        q
          .eq("group_id", user.group_id)
          .eq("active", false)),
    },
    contributions: {
      newer: await count(
        "contribution",
        (q) =>
          q
            .eq("group_id", user.group_id)
            .eq("reviewed", false),
      ),
      updated: await count(
        "contribution",
        (q) =>
          q
            .eq("group_id", user.group_id)
            .eq("reviewed", true)
            .eq("needs_review", true),
      ),
      this_month: await count(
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
      newer: await count(
        "loan",
        (q) =>
          q
            .eq("group_id", user.group_id)
            .eq("reviewed", false),
      ),
      updated: await count(
        "loan",
        (q) =>
          q
            .eq("group_id", user.group_id)
            .eq("reviewed", true)
            .eq("needs_review", true),
      ),
      this_month: await count(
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
