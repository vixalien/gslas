import type { LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import Text from "~/components/atoms/text";
import { StatusCards } from "~/components/organisms/card";

import { supabase } from "~/lib/supabase";

const Admin = () => {
  const { count } = useLoaderData<LoaderData>();

  return (
    <div style={{ maxWidth: 1300 }}>
      <Text tag="h2">Admin Dashboard</Text>
      <StatusCards
        keyProp="subtitle"
        cards={[
          {
            title: count.groups.toString(),
            subtitle: "Groups",
            link: "View All Groups",
            to: "/admin/groups",
          },
          {
            title: count.members.toString(),
            subtitle: "Members",
            link: "View All Members",
            to: "/admin/members",
          },
          {
            title: "$13,000",
            subtitle: "Savings",
            link: "View All Savings",
            to: "/admin/savings",
          },
          {
            title: "$13,000",
            subtitle: "Withdrawals",
            link: "View All Withdrawals",
            to: "/admin/withdrawals",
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
