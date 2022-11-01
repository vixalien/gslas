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

import { supabase } from "~/lib/supabase";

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
            title: "34",
            subtitle: "All Groups",
          },
          {
            title: parseInt((798 / 34).toString()),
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
            title: "798",
            subtitle: "Total Members",
          },
          {
            title: "612",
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
            title: "15",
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
            title: "96",
            subtitle: "Total loans applied",
          },
          {
            title: "74",
            subtitle: "Loans granted",
          },
          {
            title: prettyPercent(74, 96),
            subtitle: "Loan approval ratio",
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

const count = async (table: string) => {
  const { data, error } = await supabase
    .from(table)
    .select("*", { count: "estimated" });
  if (error) throw error;
  return data.length;
};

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
  };
}

export const loader: LoaderFunction = async () => {
  return {
    count: {
      groups: await count("group"),
      members: await count("member"),
    },
  } as LoaderData;
};
