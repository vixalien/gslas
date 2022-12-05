import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyNumber, prettyPercent } from "written";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";

import Text from "~/components/atoms/text";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { StatusCards } from "~/components/organisms/card";

import { T, useFluent } from "~/lib/l10n";
import { count } from "~/lib/db";

import { supabase } from "~/lib/supabase";
import dayjs from "dayjs";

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
  const { count } = useLoaderData<LoaderData>();
  const { _ } = useFluent();

  return (
    <div style={{ maxWidth: 1300 }}>
      <T id="admin-dashboard">
        <Text tag="h2">Supervisor Dashboard</Text>
      </T>
      <Spacer />
      <Description title="Groups">
        <p>Information about groups</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/supervisor/groups"
            prefix={<Icons.Matrix />}
            size="small"
          >
            View all groups
          </Button>
        </Stack>
      </Description>
      <StatusCards
        cards={[
          {
            title: prettyNumber(count.groups),
            subtitle: "All Groups",
          },
          {
            title: prettyNumber(count.members / count.groups, undefined, 0),
            subtitle: "Average members per group",
          },
        ]}
      />
      <Spacer />
      <Description title="Members">
        <p>Information about members</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/supervisor/members"
            prefix={<Icons.Matrix />}
            size="small"
          >
            View all members
          </Button>
        </Stack>
      </Description>
      <StatusCards
        cards={[
          {
            title: prettyNumber(count.members),
            subtitle: "Total Members",
          },
          {
            title: prettyNumber(count.activeMembers),
            subtitle: "Active Members",
          },
        ]}
      />
      <Spacer />
      <Description title="Contributions">
        <p>Information about contributions</p>
        <Spacer block={0.25} />
        <Stack gap={8} row wrap>
          <Button
            to="/supervisor/contributions"
            prefix={<Icons.Matrix />}
            size="small"
          >
            Contributions dashboard
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.contributionsThisMonth),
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
            to="/supervisor/loans"
            prefix={<Icons.Matrix />}
            size="small"
          >
            Loan dashboard
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.loansThisMonth),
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
    members: number;
    activeMembers: number;
    contributionsThisMonth: number;
    loansThisMonth: number;
  };
}

export const loader: LoaderFunction = async () => {
  return {
    count: {
      groups: await count("group"),
      members: await count("member"),
      activeMembers: await count(
        "member",
        (member) => member.eq("active", true),
      ),
      contributionsThisMonth: await count(
        "contribution",
        (contribution) =>
          contribution
            .gt("created_at", dayjs().set("date", 1).toISOString()),
      ),
      loansThisMonth: await count(
        "loan",
        (loan) =>
          loan
            .gt("created_at", dayjs().set("date", 1).toISOString()),
      ),
    },
  } as LoaderData;
};
