import cn from "classnames";
import { CSSProperties } from "react";

export interface ButtonProps {
  children: any;
  size?: "small" | "large";
  shape?: "square" | "circle";
  type?: "secondary" | "success" | "error" | "warning" | "primary";
  variant?: "shadow" | "ghost" | "default";
  loading?: boolean;
  disabled?: boolean;
  width?: number | string;
  style?: CSSProperties,
}

const Button = ({ children, size, shape, width, type, variant, disabled, style }: ButtonProps) => {
  const fixedWidthStyles: CSSProperties = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width,
  }

  return (
    <button
      className={cn("button", [
        {
          size,
          circle: shape === "circle",
        },
        !type ? "primary" : type,
        !variant ? "default" : variant,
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
