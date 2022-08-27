import cn from "classnames";
import { useEffect, useState } from "react";

import Spacer from "~/components/atoms/spacer";
import ErrorComponent from "~/components/molecules/error";
import Tooltip from "../tooltip";

export interface SwitchItem {
  name: any;
  value: string;
  tooltipText?: any;
  disabled?: boolean;
}

export interface SwitchProps {
  items?: SwitchItem[];
  active?: string;
  onChange?: (value: string) => void;
  size?: "small" | "large" | "medium";
  disabled?: boolean;
  width?: number | string;
  label?: any;
  error?: string;
  name?: string;
  required?: boolean;
}

const Switch = (
  {
    disabled,
    items,
    active,
    onChange,
    width,
    size,
    label,
    error,
    name,
    required,
  }: SwitchProps,
) => {
  const [customError, setError] = useState(error);
  const [currentActive, setActive] = useState(
    active ? active : items?.[0].value,
  );

  const changeActive = (item: SwitchItem) => {
    if (onChange) return onChange(item.value);
    setActive(item.value);
  };

  useEffect(() => {
    if (active) setActive(active);
  }, [active]);

  return (
    <div className="switch-group">
      <input
        type="hidden"
        onLoad={(e) => e.currentTarget.type = "text"}
        style={{ display: "none" }}
        name={name}
        defaultValue={currentActive}
        required={required || undefined}
        onInvalid={(e) => setError(e.currentTarget.validationMessage)}
      />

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

      <div
        className={cn("switch", size === "medium" ? undefined : size)}
        aria-disabled={disabled || undefined}
      >
        <noscript>
          {items
            ? (
              <select
                className="select select-input input"
                defaultValue={active}
              >
                {items?.map((item) => {
                  return (
                    <option
                      value={item.value}
                      disabled={disabled || item.disabled || undefined}
                    >
                      {item.name}
                    </option>
                  );
                })}
              </select>
            )
            : null}
        </noscript>

        {items?.map((item) => {
          const active = item.value === currentActive;
          const itemDisabled = disabled || item.disabled || undefined;

          return (
            <div
              key={item.value}
              className={cn("switch-item", {
                active,
              })}
              style={{
                width: width,
              }}
              tabIndex={0}
              onClick={() => {
                if (!itemDisabled) changeActive(item);
              }}
              aria-disabled={itemDisabled}
            >
              <Tooltip text={item.tooltipText}>
                <div className="switch-inner-item">
                  {item.name}
                </div>
              </Tooltip>
            </div>
          );
        })}
      </div>

      {typeof customError === "string"
        ? (
          <>
            <Spacer y={.25} />
            <ErrorComponent>{customError}</ErrorComponent>
          </>
        )
        : null}
    </div>
  );
};

export default Switch;
