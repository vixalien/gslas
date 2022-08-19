import { NavLink, NavLinkProps } from "@remix-run/react";
import cn from "classnames";
import { useState } from "react";

import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";

export interface NavbarProps {
  children: any;
  title?: any;
  subtitle?: any;
  aux?: any;
  to?: NavLinkProps["to"];
}

export const Navbar = (
  { children, title, subtitle, aux, to = "/" }: NavbarProps,
) => {
  const [visible, setVisible] = useState(true);

  return (
    <Stack
      className={cn("navbar", { open: visible })}
      direction="column"
      gap={4}
    >
      {(title || subtitle)
        ? (
          <Stack direction="row">
            <div className="menu-spacer" />
            <Stack direction="column" flex={1}>
              <NavLink to={to}>
                <div style={{ padding: "0 5px" }}>
                  {title
                    ? (
                      <h3
                        style={{ margin: 0, lineHeight: 1, color: "inherit" }}
                      >
                        {title}
                      </h3>
                    )
                    : null}
                  {subtitle ? <h5 style={{ margin: 0 }}>{subtitle}</h5> : null}
                </div>
              </NavLink>
            </Stack>
            <div className="menu-icon" onClick={() => setVisible(!visible)}>
              <Icons.Menu />
            </div>
          </Stack>
        )
        : null}
      <div className="content">
        {aux
          ? (
            <div className="aux">
              {aux ?? null}
            </div>
          )
          : null}
        <Spacer y={.5} />
        {children}
      </div>
    </Stack>
  );
};

export interface NavbarGroupProps {
  children?: any;
}

export const NavbarGroup = ({ children }: NavbarGroupProps) => {
  return (
    <Stack className={cn("navbar-group")} direction="column" gap={6}>
      {children}
    </Stack>
  );
};

export interface NavbarItemProps {
  children?: any;
  icon?: any;
  badge?: any;
  drop?: any;
  selected?: boolean;
  to: NavLinkProps["to"];
}

export const NavbarItem = (
  { icon, badge, drop, children, selected, to }: NavbarItemProps,
) => {
  return (
    <NavLink
      to={to}
      className={cn("navbar-item", {
        selected,
      })}
      tabIndex={selected ? -1 : 0}
    >
      {icon ? <span className="navbar-icon">{icon}</span> : null}
      {children ? <span>{children}</span> : null}
      {(badge || drop)
        ? (
          <span className="navbar-badge">
            {drop ? <Icons.DownInline /> : badge}
          </span>
        )
        : null}
    </NavLink>
  );
};

export default Navbar;
