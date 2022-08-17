import cn from "classnames";
import type { Type } from "../variables";

export interface BadgeProps {
  children: any;
  type?: Type;
  variant?: "outline" | "contrast" | "default";
}

const Badge = (
  { children, type = "surface", variant = "default" }: BadgeProps,
) => {
  return (
    <span
      className={cn(
        "badge",
        type,
        variant,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
