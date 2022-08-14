import { ClassAttributes, useRef, useState } from "react";
import cn from "classnames";
import {
  autoUpdate,
  flip,
  offset,
  Placement,
  shift,
  size,
  useClick,
  useFloating,
  useFocus,
  useInteractions,
  useRole,
} from "@floating-ui/react-dom-interactions";

import { Type } from "../../atoms/variables";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import ErrorComponent from "../error";

export type ToggleFunction = (value?: string, selected?: boolean) => void;
export type MultiChangeFunction = (value?: string[]) => void;

export interface SelectProps {
  children?: any;
  type?: Type;
  position?: Placement;
  options?: ListOption[];
  groups?: GroupProps[];
  label?: string;
  addDividers?: boolean;
  placeholder?: string;
  disableAutoClose?: boolean;
  disabled?: boolean;
  prefix?: any;
  suffix?: any;
  valid?: boolean;
  error?: boolean | string;
  ref?: ClassAttributes<HTMLDivElement>["ref"];
  clearable?: boolean;
}

export interface MultiSelectProps extends SelectProps {
  multiple: true;
  defaultValue?: undefined;
  onChange?: MultiChangeFunction;
}

export interface SingleSelectProps extends SelectProps {
  multiple?: false;
  defaultValue?: string;
  onChange?: ToggleFunction;
}

type SingleOrMultiSelectProps = MultiSelectProps | SingleSelectProps;

const isMultiSelect = (
  multiple: boolean | undefined,
  _onChange: ToggleFunction | MultiChangeFunction | undefined,
): _onChange is MultiChangeFunction | undefined => {
  return multiple === true;
};

const getTextForOption = (value: string | undefined, groups?: GroupProps[]) => {
  if (!value || !groups) return;
  for (const group of groups) {
    for (const option of group.options) {
      if (!isDivider(option) && option.value === value) return option.text;
    }
  }
};

const Select = (
  {
    label,
    position = "bottom-start",
    type = "surface",
    placeholder = "Select",
    options,
    groups,
    defaultValue,
    children,
    addDividers = true,
    multiple,
    onChange,
    disableAutoClose = multiple,
    disabled,
    prefix,
    valid,
    error,
    suffix,
    clearable,
    ref,
  }: SingleOrMultiSelectProps,
) => {
  const [visible, setVisible] = useState(false);
  const [customDefault, setCustomDefault] = useState(defaultValue);
  const [clearVisible, setClearVisible] = useState(false);
  const inputRef = useRef<HTMLDivElement | null>(null);

  const { x, y, reference, floating, strategy, update, context } = useFloating({
    placement: position,
    strategy: "fixed",
    open: visible,
    onOpenChange: setVisible,
    whileElementsMounted: autoUpdate,
    middleware: [
      flip(),
      shift({
        padding: 10,
      }),
      offset(10),
      size({
        apply({ availableWidth, availableHeight, elements, rects }) {
          Object.assign((elements.floating.children[0] as HTMLElement).style, {
            maxWidth: `${availableWidth - 10}px`,
            maxHeight: `${availableHeight - 10}px`,
            width: `${rects.reference.width}px`,
          });
        },
      }),
    ],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useFocus(context),
    useRole(context),
    useClick(context),
  ]);

  const onOptionToggle = (value?: string, selected?: boolean) => {
    if (!managedGroups) return;
    const tempGroups = [...managedGroups];
    const ismulti = isMultiSelect(multiple, onChange);
    let selectedValues: string[] = [];

    for (const groupIndex in tempGroups) {
      const group = tempGroups[groupIndex];
      for (const optionIndex in group.options) {
        const option = group.options[optionIndex];
        let updatedSelected: boolean | undefined;

        if (isDivider(option)) continue;
        if (ismulti) {
          if (value && value === option.value) {
            updatedSelected = selected;
            selectedValues.push(option.value);
          } else if (option.selected === true) {
            selectedValues.push(option.value!);
          }
        } else {
          if (value && value === option.value) {
            updatedSelected = true;
          } else if (option.selected === true) {
            updatedSelected = false;
          }
        }
        if (typeof updatedSelected === "boolean") {
          (tempGroups[groupIndex].options[optionIndex] as OptionProps)
            .selected = updatedSelected;
        }
      }
    }

    if (ismulti) {
      onChange?.(selectedValues);
    } else {
      onChange?.(value, selected);
      !disableAutoClose && setVisible(false);
    }

    setGroups(tempGroups);
    setCustomDefault(undefined);

    if (!ismulti && value) {
      setClearVisible(true);
      setSelectedValue(getTextForOption(value, tempGroups));
    } else if (ismulti && selectedValues.length !== 0) {
      setClearVisible(true);
    } else {
      setClearVisible(false);
    }
  };

  const getInitialGroups = () =>
    getGroups({ options, groups, defaultValue, onToggle: onOptionToggle });

  const [managedGroups, setGroups] = useState(getInitialGroups());
  const [selectedValue, setSelectedValue] = useState(
    getTextForOption(defaultValue, managedGroups),
  );

  if (!managedGroups && !children) {
    throw new Error(
      "You must provide either groups, options or children to Select",
    );
  }

  return (
    <div
      className="select"
      onBlur={(e) => {
        if (e.relatedTarget) {
          const parents = [...(function* (e) {
            /// @ts-ignore get all parents
            while (e = e.parentNode) yield e;
          })(e.relatedTarget)] as HTMLElement[];
          if (parents.includes(e.currentTarget)) return;
        }
        setVisible(false);
      }}
      onKeyDown={e => {
        if (e.key === "Escape") setVisible(false);
      }}
    >
      {label
        ? (
          <>
            <h5>{label}</h5>
            <Spacer y={0.25} />
          </>
        )
        : null}

      <div
        className={cn("input select-input", {
          disabled,
          valid,
          error,
        })}
        tabIndex={0}
        ref={(e) => {
          if (typeof ref === "function") ref(e);
          reference(e);
        }}
        data-show={visible ? true : undefined}
        aria-disabled={disabled}
        {...(disabled ? {} : getReferenceProps())}
      >
        {prefix
          ? (
            <div className="prefix">
              {prefix}
            </div>
          )
          : null}

        <div
          className={cn("label", {
            "placeholder-shown": !selectedValue && placeholder,
          })}
        >
          {selectedValue || placeholder}
        </div>

        <div className="suffix">
          {error ? <Icons.Warn /> : null}
          {valid ? <Icons.Pass /> : null}
          {clearable
            ? (
              <Icons.Fail
                className="clear-button"
                hidden={!clearVisible}
                onClick={() => {
                  setClearVisible(false);
                  setGroups(getInitialGroups());
                  setSelectedValue(defaultValue);
                }}
              />
            )
            : null}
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

      <Spacer y={.25} />

      <div
        ref={floating}
        className={cn(
          "select-popper",
          type,
        )}
        style={{
          position: strategy,
          top: y ?? 0,
          left: x ?? 0,
        }}
        data-show={visible ? "show" : undefined}
        tabIndex={visible ? 0 : -1}
        aria-label={label}
        {...(disabled ? {} : getFloatingProps())}
      >
        <div className="select-container">
          <div className="content">
            {children ? children : managedGroups!.map((group, index) => (
              <>
                <Group
                  key={group.title || index}
                  {...group}
                  defaultValue={customDefault}
                  onToggle={onOptionToggle}
                />
                {addDividers && (index !== managedGroups!.length - 1)
                  ? <Divider divider={true} />
                  : null}
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export type ListOption = OptionProps | DividerProps;

interface OptionOrDividerProps {
  option: ListOption;
  defaultValue?: string;
  onToggle?: ToggleFunction;
}

const OptionOrDivider = (
  { option, defaultValue, onToggle }: OptionOrDividerProps,
) => {
  if (isDivider(option)) {
    return <Divider divider={option.divider} />;
  }
  return (
    <Option
      selected={defaultValue ? option.value === defaultValue : false}
      onToggle={onToggle}
      {...option}
    />
  );
};

export const getGroups = (
  { options, groups, defaultValue, onToggle }:
    & Pick<SelectProps, "options" | "groups">
    & { onToggle: ToggleFunction; defaultValue?: string },
): GroupProps[] | undefined => {
  if (groups) return structuredClone(groups);
  if (options) {
    return [{
      options: structuredClone(options),
      defaultValue,
      onToggle,
    }];
  }
};

// export const SelectOptions = ({ options, groups, children, defaultValue, addDividers = true, onToggle }: Pick<SelectProps, "options" | "groups" | "children" | "defaultValue" | "onToggle" | "addDividers">) => {
//   if (children) return children;
//   if (groups) return groups.map((group, index) => <>
//     <Group key={group.title || index} {...group} defaultValue={defaultValue} onToggle={onToggle} />
//     {addDividers && (index - 1 !== groups.length) ? <Divider divider={true} /> : null}
//   </>);
//   if (options) return options.map((option, index) => <OptionOrDivider key={index} option={option} defaultValue={defaultValue} onToggle={onToggle} />);
// }

export interface OptionProps {
  value?: string;
  text: any;
  selected?: boolean;
  disabled?: boolean;
  onToggle?: ToggleFunction;
}

const Option = ({ value, text, selected, disabled, onToggle }: OptionProps) => {
  return (
    <div
      className="option"
      role="option"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={() => !disabled && onToggle?.(value, !selected)}
    >
      <span className="selected-check">
        {selected ? <Icons.TickInline /> : null}
      </span>{" "}
      <option value={value} disabled={disabled}>
        {text}
      </option>
    </div>
  );
};

export interface DividerProps {
  divider?: boolean;
}

const Divider = ({ divider }: DividerProps) => {
  if (!divider) return null;
  return <div className="divider" />;
};

export interface GroupProps {
  title?: any;
  options: ListOption[];
  defaultValue?: string;
  onToggle?: ToggleFunction;
}

const isDivider = (item: ListOption): item is DividerProps => {
  return (item as DividerProps).divider === true;
};

export const Group = (
  { title, options, defaultValue, onToggle }: GroupProps,
) => {
  return (
    <div>
      {title
        ? (
          <h5>
            <span>{title}</span>
          </h5>
        )
        : null}
      {options.map((option, index) => (
        <OptionOrDivider
          key={index}
          option={option}
          defaultValue={defaultValue}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default Select;
