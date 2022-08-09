import cn from "classnames";

export interface BadgeProps {
  children: any;
  type?: "success" | "error" | "error" | "warning" | "primary" | "secondary";
  variant?: "outline" | "contrast" | "default";
}

const Badge = ({ children, type = "primary", variant = "default" }: BadgeProps) => {
  return <span className={
    cn(
      "badge",
      type,
      variant,
    )
  }>
    {children}
  </span>
}

export default Badge;
