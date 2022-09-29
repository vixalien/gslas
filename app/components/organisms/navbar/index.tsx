import type { NavLinkProps } from "@remix-run/react";
import { useLocation } from "@remix-run/react";
import { Link, NavLink } from "@remix-run/react";
import cn from "classnames";
import { useEffect, useState } from "react";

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
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setVisible(false);
  }, [location]);

  return (
    <Stack
      className={cn("navbar", { open: visible })}
      direction="column"
      gap={4}
      align="stretch"
    >
      {(title || subtitle)
        ? (
          <Stack
            direction="row"
            align="stretch"
            style={{
              minHeight: "45px",
            }}
          >
            <div className="menu-spacer" />
            <Stack
              direction="column"
              flex={1}
              align={{
                sm: "center",
                md: "center",
                lg: "flex-start",
              }}
              justify="center"
            >
              <Link to={to}>
                <div style={{ padding: "0 5px" }}>
                  {title
                    ? (
                      <h2
                        style={{ margin: 0, lineHeight: 1, color: "inherit" }}
                      >
                        {title}
                      </h2>
                    )
                    : null}
                  {subtitle ? <h5 style={{ margin: 0 }}>{subtitle}</h5> : null}
                </div>
              </Link>
            </Stack>
            <div className="menu-icon" onClick={() => setVisible(!visible)}>
              <Icons.Menu />
            </div>
          </Stack>
        )
        : null}
      <div className="navbar-content">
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
    <Stack
      className={cn("navbar-group")}
      direction="column"
      gap={6}
      align="stretch"
    >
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
      className={({ isActive }) =>
        cn("navbar-item", {
          selected: selected || isActive,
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

export interface SidebarProps extends Omit<NavbarProps, "children"> {
  links: (Omit<NavbarItemProps, "children"> & {
    text: any;
  })[];
  content: any;
  extra?: any;
}

export const Sidebar = ({ links, content, extra, ...props }: SidebarProps) => {
  return (
    <Stack
      gap="0"
      direction={{
        sm: "column",
        md: "column",
        lg: "row",
      }}
      style={{
        height: "100%",
      }}
      align="stretch"
      className="app-container"
    >
      <Navbar
        {...props}
      >
        <NavbarGroup>
          {links.map(
            ({ text, ...props }: SidebarProps["links"][number], id) => {
              return (
                <NavbarItem
                  key={typeof props.to === "string" ? props.to : id}
                  {...props}
                >
                  {text}
                </NavbarItem>
              );
            },
          )}
        </NavbarGroup>
        {extra}
      </Navbar>
      <main style={{ flex: 1, padding: 10 }}>
        {content}
      </main>
    </Stack>
  );
};
