import cn from "classnames";
import { useEffect } from "react";
import type { ChangeEvent, InputHTMLAttributes } from "react";
import { useState } from "react";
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

const getValue = (
  indeterminate: boolean | undefined,
  checked: boolean | "indeterminate" | undefined,
  defaultChecked: boolean | "indeterminate" | undefined,
) => {
  return indeterminate === true
    ? "indeterminate"
    : typeof checked !== "undefined"
    ? checked
    : typeof defaultChecked !== "undefined"
    ? defaultChecked
    : false;
};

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
  const [managedChecked, setChecked] = useState(
    getValue(indeterminate, checked, defaultChecked),
  );

  const toggle = () => {
    const value = (managedChecked === "indeterminate" ? true : !managedChecked);
    setChecked(value);
  };

  useEffect(() => {
    setChecked(getValue(indeterminate, checked, defaultChecked));
  }, [checked, indeterminate, defaultChecked]);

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
        aria-disabled={disabled || undefined}
      >
        <input
          className={cn("checkbox mu", className, {
            indeterminate: managedChecked === "indeterminate",
            checked: managedChecked,
          })}
          type="checkbox"
          disabled={disabled || undefined}
          checked={managedChecked === "indeterminate" ? false : managedChecked}
          onChange={onChange || (() => {
            toggle();
            return null;
          })}
          {...props}
        />
        {children
          ? (
            <span>
              {children}
            </span>
          )
          : null}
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
