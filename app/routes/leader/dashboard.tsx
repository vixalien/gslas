import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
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
            title: "10",
            subtitle: "Active Members",
            link: "View all active members",
            to: "/leader/members?active",
          },
          {
            title: "5",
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
            prefix={<Icons.Matrix />}
            size="small"
          >
            Contributions dashboard
          </Button>
          <Button
            to="/leader/contributions/list?needs_review"
            size="small"
            variant="inline"
            prefix={<Icons.Warn />}
          >
            New &amp; Updated contributions
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: "10",
            subtitle: <WithWarning text="New contributions" />,
          },
          {
            title: "5",
            subtitle: <WithWarning text="Updated contributions" />,
          },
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
            to="/leader/loans"
            prefix={<Icons.Matrix />}
            size="small"
          >
            Loan dashboard
          </Button>
          <Button
            to="/leader/loans/list?needs_review"
            size="small"
            variant="inline"
            prefix={<Icons.Warn />}
          >
            New &amp; Updated loans
          </Button>
        </Stack>
      </Description>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: "1",
            subtitle: <WithWarning text="New loans" />,
          },
          {
            title: "5",
            subtitle: <WithWarning text="Updated loans" />,
          },
          {
            title: "5",
            subtitle: "loans this month",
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
