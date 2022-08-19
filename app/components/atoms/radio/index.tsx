import cn from "classnames";
import { createContext, useContext } from "react";
import Container from "../container";
import Spacer from "../spacer";

export interface RadioGroupProps {
  label?: string;
  name: string;
  value?: string | null;
  onChange?: (value: string) => void;
  children?: any;
  required?: boolean;
  disabled?: boolean;
}

type IValueContext =
  & Pick<
    RadioGroupProps,
    "value" | "required" | "onChange" | "disabled"
  >
  & {
    name?: string;
  };

const ValueContext = createContext<IValueContext>({});

export const RadioGroup = ({
  label,
  name,
  value,
  onChange,
  children,
  required,
  disabled,
}: RadioGroupProps) => {
  return (
    <ValueContext.Provider
      value={{ value, onChange, name, required, disabled }}
    >
      <div className="radio-group" aria-labelledby={label} role="radiogroup">
        {children}
      </div>
    </ValueContext.Provider>
  );
};

export interface RadioItemProps {
  value: string;
  children?: any;
  disabled?: boolean;
  label?: any;
}

export const RadioItem = (
  { children, value, disabled, label }: RadioItemProps,
) => {
  const {
    value: selectedValue,
    onChange,
    name,
    required,
    disabled: groupDisabled,
  } = useContext(
    ValueContext,
  );

  const radioDisabled = (groupDisabled || disabled) ?? undefined;

  return (
    <label className="radio-container">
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
        className="radio-item"
        row
        align="center"
        gap={0.25}
        aria-disabled={radioDisabled}
      >
        <input
          className="radio"
          type="radio"
          name={name}
          value={value}
          checked={value === selectedValue}
          onChange={() => onChange?.(value)}
          required={required || undefined}
          disabled={radioDisabled}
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

export default RadioItem;
