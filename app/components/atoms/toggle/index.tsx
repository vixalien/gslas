import cn from "classnames";
import type { InputHTMLAttributes } from "react";

import Tooltip from "~/components/molecules/tooltip";
import ErrorComponent from "~/components/molecules/error";
import Icons from "../icons";
import Spacer from "../spacer";

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: any;
  tooltip?: any;
  error?: any;
}

const Toggle = (
  { className, label, tooltip, error, ...props }: ToggleProps,
) => {
  return (
    <div>
      {label
        ? (
          <>
            <span className="text pre-title">
              {label}
              {tooltip
                ? (
                  <Tooltip text={tooltip}>
                    <Icons.Info />
                  </Tooltip>
                )
                : null}
            </span>
            <Spacer y={.25} />
          </>
        )
        : null}

      <input
        type="checkbox"
        className={cn("toggle", className)}
        {...props}
      />

      {typeof error === "string"
        ? (
          <>
            <Spacer y={.25} />
            <ErrorComponent>{error}</ErrorComponent>
          </>
        )
        : null}
    </div>
  );
};

export default Toggle;
