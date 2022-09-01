import Badge from "~/components/atoms/badge";
import { Navbar, NavbarGroup, NavbarItem } from ".";

import { name } from "~/constants/app.json";

const Style = () => {
  return (
    <style>
      {`body { margin: 0 };
body, #root {
  height: 100%;
  width: 100%;
}`}
    </style>
  );
};

export default {
  Default: (
    <>
      <Navbar
        title={name}
        subtitle="Admin"
      >
        <NavbarGroup>
          <NavbarItem selected={true} to="/dashboard">Dashboard</NavbarItem>
          <NavbarItem to="/groups">Groups</NavbarItem>
          <NavbarItem to="/transactions">Transactions</NavbarItem>
          <NavbarItem
            to="/notifications"
            badge={<Badge type="secondary" variant="outline">30</Badge>}
          >
            Notifications
          </NavbarItem>
          <NavbarItem to="/members">Members</NavbarItem>
          <NavbarItem to="/account">Account</NavbarItem>
        </NavbarGroup>
      </Navbar>
      <Style />
    </>
  ),
};
