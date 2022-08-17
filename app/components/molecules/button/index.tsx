import cn from "classnames";
import type { CSSProperties } from "react";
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
  }: ButtonProps,
) => {
  const fixedWidthStyles: CSSProperties = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width,
  };

  return (
    <button
      className={cn("button", [
        {
          circle: shape === "circle",
        },
        size === "medium" ? undefined : size,
        type,
        variant,
      ])}
      style={{
        ...(width ? fixedWidthStyles : {}),
        ...style,
      }}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
