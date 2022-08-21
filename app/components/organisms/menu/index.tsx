import type { Placement } from "@floating-ui/react-dom-interactions";
import type { LinkProps } from "@remix-run/react";
import { Link } from "@remix-run/react";
import cn from "classnames";
import type { HTMLAttributes } from "react";
import { createElement } from "react";

export interface MenuProps {
  children: any;
  reservePrefix?: boolean;
  maxWidth?: number | string;
  width?: number | string;
  arrow?: ArrowProps;
}

export const Menu = (
  { children, reservePrefix = true, width, maxWidth, arrow }: MenuProps,
) => {
  return (
    <>
      {arrow ? <Arrow {...arrow} /> : null}
      <div
        className={cn("menu", {
          "reserve-prefix": reservePrefix,
        })}
        style={{
          width,
          maxWidth,
        }}
      >
        {children}
      </div>
    </>
  );
};

export interface BaseItemProps {
  prefix?: any;
  reservePrefix?: any;
  children?: any;
  suffix?: any;
  disabled?: any;
}

interface DivItemProps extends HTMLAttributes<HTMLDivElement> {
  to?: undefined;
}

// @ts-expect-error weird types
interface LinkItemProps extends Omit<LinkProps, "prefix"> {
  to?: LinkProps["to"];
}

type ItemProps = BaseItemProps & (DivItemProps | LinkItemProps);

export const Item = (
  {
    to,
    prefix,
    suffix,
    children,
    reservePrefix = true,
    disabled,
    onClick,
    className,
    ...props
  }: ItemProps,
) => {
  const element = to ? Link : "div";

  return createElement(
    element,
    {
      to: to as any,
      className: cn("menu-item", className),
      tabIndex: disabled ? -1 : 0,
      "aria-disabled": disabled,
      onClick: (e: any) => !disabled && onClick?.(e),
      ...props,
    } as any,
    <>
      {(reservePrefix && !prefix) ? <span className="reserved-prefix" /> : null}
      {prefix ? <span className="prefix">{prefix}</span> : null}
      <span className="content">{children}</span>
      {suffix ? <span className="suffix">{suffix}</span> : null}
    </>,
  );
};

export interface DividerProps {
  divider?: boolean;
}

export const Divider = () => {
  return <hr className="menu-divider" />;
};

export interface TitleProps {
  children?: any;
}

export const Title = ({ children }: TitleProps) => {
  return (
    <h5 className="menu-title">
      <span>{children}</span>
    </h5>
  );
};

export interface ArrowProps extends HTMLAttributes<HTMLDivElement> {
  x?: number;
  y?: number;
  placement?: Placement;
}

export const Arrow = (
  { placement = "bottom", x = 16, y, style }: ArrowProps,
) => {
  const staticSide = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right",
  }[placement.split("-")[0]] as "bottom" | "right" | "top" | "left";

  return (
    <div
      className="menu-arrow"
      style={{
        top: y ?? "",
        left: x ?? "",
        bottom: "",
        right: "",
        [staticSide]: -4,
        ...style,
      }}
    />
  );
};
