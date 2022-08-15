import cn from "classnames";
import { ChangeEvent, InputHTMLAttributes, useState } from "react";
import Container from "../container";
import Spacer from "../spacer";

export interface CheckboxProps extends
  Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "checked" | "defaultChecked"
  > {
  indeterminate?: boolean;
  children?: any;
  checked?: "indeterminate" | boolean;
  defaultChecked?: "indeterminate" | boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  label?: any;
}

const Checkbox = (
  {
    className,
    indeterminate,
    children,
    disabled,
    defaultChecked,
    checked,
    onChange,
    label,
    ...props
  }: CheckboxProps,
) => {
  const [managedChecked, toggle] = useCheckbox(
    indeterminate ? "indeterminate" : checked || defaultChecked,
  );

  return (
    <label className="checkbox-container">
      {label
        ? (
          <>
            <span className="text pre-title">
              {label}
            </span>
            <Spacer y={.25} />
          </>
        )
        : null}

      <Container
        row
        className="checkbox-box"
        align="center"
        gap={0.25}
        aria-disabled={disabled ?? undefined}
      >
        <input
          className={cn("checkbox mu", className, {
            indeterminate: managedChecked === "indeterminate",
          })}
          type="checkbox"
          disabled={disabled}
          checked={managedChecked === "indeterminate" ? false : managedChecked}
          onChange={onChange || toggle}
          {...props}
        />
        <span>
          {children}
        </span>
      </Container>
    </label>
  );
};

export const useCheckbox = (
  value: boolean | "indeterminate" | undefined | null,
): [boolean | "indeterminate", () => boolean | "indeterminate"] => {
  const [checked, setChecked] = useState(value ?? false);

  const toggle = () => {
    const value = (checked === "indeterminate" ? true : !checked);
    setChecked(value);
    return value;
  };

  return [checked, toggle];
};

export default Checkbox;
