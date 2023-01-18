import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyNumber } from "written";

import { bar, line } from "shown";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Text from "~/components/atoms/text";
import Button from "~/components/molecules/button";
import Description from "~/components/molecules/description";
import { StatusCards } from "~/components/organisms/card";

import { T, useFluent } from "~/lib/l10n";
import { count } from "~/lib/db";

import { supabaseClient } from "~/lib/supabase";
import dayjs from "dayjs";
import { Member } from "~/components/templates/member";
import { useMemo } from "react";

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
  const { count, members_creation } = useLoaderData<LoaderData>();
  const { _ } = useFluent();

  const months = useMemo(() => {
    const months = [];
    for (let i = 0; i < 4; i++) {
      months.push(dayjs().subtract(i, "month").endOf("month").toDate());
    }
    return months
      .reverse();
  }, []);

  const graph = line({
    data: months.map((month) => {
      return members_creation.filter((creation) => {
        return dayjs(creation.created_at).isBefore(month);
      }).length;
    }),
    xAxis: {
      label: months.map((month) => dayjs(month).format("MMM")),
    },
    map: {
      curve: "monotone"
    },
  });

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
            title: prettyNumber(count.members / count.groups, undefined, 2),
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
            actions: (
              <div
                style={{ height: 100, marginTop: 12 }}
                dangerouslySetInnerHTML={{ __html: graph }}
              />
            ),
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
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.contributionsThisMonth),
            subtitle: "Contributions this month",
          },
        ]}
      />
      <Spacer />
      <Description title="Loans">
        <p>Information about loans</p>
        <Spacer block={0.25} />
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: prettyNumber(count.loansThisMonth),
            subtitle: "Loans this month",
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
  members_creation: Pick<Member, "created_at">[];
  count: {
    groups: number;
    members: number;
    activeMembers: number;
    contributionsThisMonth: number;
    loansThisMonth: number;
  };
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = await supabaseClient(request);

  const { data, error } = await supabase
    .from("member")
    .select("created_at")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return {
    members_creation: data,
    count: {
      groups: await count(
        supabase,
        "group",
        (group) => group.eq("terminated", false),
      ),
      members: await count(
        supabase,
        "member",
        (member) => member.eq("terminated", false),
      ),
      activeMembers: await count(
        supabase,
        "member",
        (member) => member.eq("active", true).eq("terminated", false),
      ),
      contributionsThisMonth: await count(
        supabase,
        "contribution",
        (contribution) =>
          contribution
            .gt("created_at", dayjs().set("date", 1).toISOString()),
      ),
      loansThisMonth: await count(
        supabase,
        "loan",
        (loan) =>
          loan
            .gt("created_at", dayjs().set("date", 1).toISOString()),
      ),
    },
  } as LoaderData;
};
