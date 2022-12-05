import cn from "classnames";
import { DetailedHTMLProps, SelectHTMLAttributes } from "react";
import Icons from "~/components/atoms/icons";

import Spacer from "~/components/atoms/spacer";
import { Type } from "~/components/atoms/variables";
import ErrorComponent from "../error";

export interface ListOption {
  value?: string;
  text: any;
  disabled?: boolean;
}

export interface GroupOption {
  title?: any;
  options: ListOption[];
}

type RawSelectProps = DetailedHTMLProps<
  SelectHTMLAttributes<HTMLSelectElement>,
  HTMLSelectElement
>;

export interface SelectProps extends
  Omit<
    RawSelectProps,
    "size"
  > {
  selectSize?: RawSelectProps["size"];
  type?: Type;
  options?: ListOption[];
  groups?: GroupOption[];
  label?: string;
  prefix?: any;
  suffix?: any;
  valid?: boolean;
  error?: boolean | string;
  size?: "small" | "large" | "medium";
  blend?: boolean;
  disabled?: boolean;
  width?: number | string;
}

export const Select = ({
  type,
  options,
  groups,
  label,
  prefix,
  suffix,
  valid,
  error,
  size,
  disabled,
  blend,
  selectSize,
  width,
  ...props
}: SelectProps) => {
  return (
    <label className="input-area select" style={{ width }}>
      {label
        ? (
          <>
            <span className="text pre-title">{label}</span>
            <Spacer y={.25} />
          </>
        )
        : null}

      <div
        className={cn("input", "select-input", {
          valid,
          error,
          disabled,
          blend,
          "has-prefix": prefix,
          "has-suffix": suffix,
        }, size === "medium" ? undefined : size)}
      >
        {prefix
          ? (
            <div className="prefix">
              {prefix}
            </div>
          )
          : null}

        <select
          {...{ disabled, size: selectSize, ...props }}
        >
          {options?.map((option, index) => (
            <option
              key={option.value ?? index}
              value={option.value}
              disabled={option.disabled}
            >
              {option.text}
            </option>
          ))}
          {groups?.map((group, index) => (
            <optgroup
              key={group.title ?? index}
              label={group.title}
            >
              {group.options.map((option, index) => (
                <option
                  key={option.value ?? index}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.text}
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <div className="suffix">
          {error ? <Icons.Warn /> : null}
          {valid ? <Icons.Pass /> : null}
          {suffix ? suffix : null}

          <span className="down-arrow">
            <Icons.DownInline />
          </span>
        </div>
      </div>

      {typeof error === "string"
        ? (
          <>
            <Spacer y={.25} />
            <ErrorComponent>{error}</ErrorComponent>
          </>
        )
        : null}
    </label>
  );
};

export default Select;
