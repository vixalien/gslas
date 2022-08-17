import cn from "classnames";
import type { InputHTMLAttributes } from "react";

export type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

const Toggle = ({ className, ...props }: ToggleProps) => {
  return (
    <input
      type="checkbox"
      className={cn("toggle", className)}
      {...props}
    />
  );
};

export default Toggle;
