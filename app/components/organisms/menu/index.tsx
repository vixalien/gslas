import { Placement } from "@floating-ui/react-dom-interactions";
import cn from "classnames";
import { HTMLAttributes } from "react";

export interface MenuProps {
  children: any;
  reservePrefix?: boolean;
  maxWidth?: number | string;
  width?: number | string;
  arrow?: true | ArrowProps;
}

export const Menu = (
  { children, reservePrefix = true, width, maxWidth, arrow }: MenuProps,
) => {
  return (
    <div
      className={cn("menu", {
        "reserve-prefix": reservePrefix,
      })}
      style={{
        width,
        maxWidth,
        position: arrow === true ? "relative" : undefined,
      }}
    >
      {arrow ? <Arrow {...(typeof arrow === "object" ? arrow : {})} /> : null}
      {children}
    </div>
  );
};

export interface ItemProps extends HTMLAttributes<HTMLDivElement> {
  prefix?: any;
  reservePrefix?: any;
  children?: any;
  suffix?: any;
  disabled?: any;
}

export interface DividerProps {
  divider?: boolean;
}

export const Item = (
  {
    prefix,
    suffix,
    children,
    reservePrefix = true,
    disabled,
    onClick,
    ...props
  }: ItemProps,
) => {
  return (
    <div
      className="menu-item"
      role="option"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={(e) => !disabled && onClick?.(e)}
      {...props}
    >
      {(reservePrefix && !prefix) ? <span className="reserved-prefix" /> : null}
      {prefix ? <span className="prefix">{prefix}</span> : null}
      <span className="content">{children}</span>
      {suffix ? <span className="suffix">{suffix}</span> : null}
    </div>
  );
};

export default Menu;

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
