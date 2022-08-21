import type { LinkProps } from "@remix-run/react";
import { Link } from "@remix-run/react";
import cn from "classnames";
import type { CSSProperties, HTMLAttributes } from "react";
import { createElement } from "react";
import Spacer from "~/components/atoms/spacer";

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
}

interface LinkButtonProps extends Omit<LinkProps, "prefix"> {
  to: LinkProps["to"];
}

interface HTMLButtonProps extends HTMLAttributes<HTMLButtonElement> {
  to?: undefined;
}

export type ButtonProps = RawButtonProps & (LinkButtonProps | HTMLButtonProps);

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
    ...props
  }: ButtonProps,
) => {
  const fixedWidthStyles: CSSProperties = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width,
  };

  const component = to ? Link : "button";

  return createElement(
    component,
    {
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
        flex: (flex === true ? 1 : flex) || undefined,
        ...(width ? fixedWidthStyles : {}),
        ...style,
      },
      /// @ts-expect-error disabled is not a valid property of type LinkProps
      "disabled": disabled,
      ...props,
    },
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
