import { Link, LinkProps } from "@remix-run/react";
import cn from "classnames";
import { createElement, CSSProperties } from "react";

import type { Type } from "~/components/atoms/variables";

export interface ButtonProps {
  children: any;
  size?: "small" | "medium" | "large";
  shape?: "square" | "circle";
  type?: Type;
  variant?: "shadow" | "ghost" | "default" | "inline";
  loading?: boolean;
  disabled?: boolean;
  width?: number | string;
  style?: CSSProperties;
  to?: LinkProps["to"];
}

const Button = (
  {
    children,
    size,
    shape,
    width,
    type = "surface",
    variant = "default",
    disabled,
    style,
    to,
  }: ButtonProps,
) => {
  const fixedWidthStyles: CSSProperties = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width,
  };

  const component = to ? Link : "button";

  return createElement(component, {
    to: to!,
    className: cn("button", [
      {
        circle: shape === "circle",
      },
      size === "medium" ? undefined : size,
      type,
      variant,
    ]),
    style: {
      ...(width ? fixedWidthStyles : {}),
      ...style,
    },
    /// @ts-expect-error disabled is not a valid property of type LinkProps
    "disabled": disabled,
  }, children);
};

export default Button;
