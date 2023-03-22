import type { LinkProps } from "@remix-run/react";
import { Link } from "@remix-run/react";
import cn from "classnames";
import type { CSSProperties, HTMLAttributes } from "react";
import { createElement } from "react";

import type { Type } from "~/components/atoms/variables";

interface RawButtonProps {
  children: any;
  size?: "small" | "medium" | "large";
  shape?: "square" | "circle";
  color?: Type;
  variant?: "shadow" | "ghost" | "default" | "inline";
  loading?: boolean;
  disabled?: boolean;
  width?: number | string;
  style?: CSSProperties;
  to?: LinkProps["to"];
  flex?: CSSProperties["flex"] | boolean;
  prefix?: any;
  suffix?: any;
  external?: boolean;
}

type LinkButtonProps =
  & Omit<LinkProps, "prefix">
  & {
    to: LinkProps["to"];
  }
  & RawButtonProps
  & {
    prefix?: any;
  };

type HTMLButtonProps = HTMLAttributes<HTMLButtonElement> & {
  to?: undefined;
} & RawButtonProps;

export type ButtonProps = LinkButtonProps | HTMLButtonProps;

const Button = (
  {
    children,
    size,
    shape,
    width,
    color: type = "surface",
    variant = "default",
    disabled,
    style,
    to,
    flex,
    prefix,
    suffix,
    className,
    external,
    ...props
  }: ButtonProps,
) => {
  const fixedWidthStyles: CSSProperties = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width,
  };

  const component = (!to || disabled) ? "button" : external ? "a" : Link;

  const link_props = {
    to: external ? undefined : to! as any,
    // @-ts-expect-error disabled is not a valid property of type LinkProps
    href: external ? to! : undefined as any,
    className: cn("button", [
      {
        circle: shape === "circle",
      },
      size === "medium" ? undefined : size,
      type,
      variant,
      className,
    ]),
    style: {
      flex: (flex === true ? 1 : flex) || undefined,
      ...(width ? fixedWidthStyles : {}),
      ...style,
    },
    // @-ts-expect-error disabled is not a valid property of type LinkProps
    "disabled": disabled,
    ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
    ...props,
  } as any;

  return createElement(
    component,
    link_props,
    <>
      {prefix
        ? (
          <span className="prefix">
            {prefix}
          </span>
        )
        : null}
      <span className="button-text">
        {children}
      </span>
      {suffix
        ? (
          <span className="suffix">
            {suffix}
          </span>
        )
        : null}
    </>,
  );
};

export default Button;
