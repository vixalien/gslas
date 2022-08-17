import cn from "classnames";
import { useEffect, useState } from "react";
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
}

const Switch = (
  { disabled, items, active, onChange, width, size }: SwitchProps,
) => {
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
    <div
      className={cn("switch", size === "medium" ? undefined : size)}
      aria-disabled={disabled ?? undefined}
    >
      {items?.map((item) => {
        const active = item.value === currentActive;
        const itemDisabled = disabled ?? item.disabled ?? undefined;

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
  );
};

export default Switch;
