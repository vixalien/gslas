import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Text from "~/components/atoms/text";
import Button from "~/components/molecules/button";
import { StatusCards } from "~/components/organisms/card";

import { LinkProps } from "@remix-run/react";

const Admin = () => {
  return (
    <>
      <Text tag="h2">Admin Dashboard</Text>
      <StatusCards
        cards={[
          {
            title: "13",
            subtitle: "Groups",
            link: "View All Groups",
            to: "/admin/groups",
          },
          {
            title: "13,000",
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
    </>
  );
};

export default Admin;
