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
  size?: "small" | "large" | "normal";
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
      className={cn("switch", size === "normal" ? undefined : size)}
      aria-disabled={disabled ?? undefined}
    >
      {items?.map((item) => {
        const active = item.value === currentActive;
        return (
          <div
            key={item.value}
            className={cn("switch-item", {
              active,
            })}
            style={{
              width: width,
            }}
            tabIndex={-1}
            onClick={() => changeActive(item)}
            aria-disabled={item.disabled ?? undefined}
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
