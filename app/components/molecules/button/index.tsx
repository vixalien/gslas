import cn from "classnames";
import { CSSProperties } from "react";
import { Type } from "~/components/atoms/variables";

export interface ButtonProps {
  children: any;
  size?: "small" | "large" | "default";
  shape?: "square" | "circle";
  type?: Type | "default";
  variant?: "shadow" | "ghost" | "default";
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
        size === "default" ? undefined : size,
        type === "default" ? "success" : type,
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
