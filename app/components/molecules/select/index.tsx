import type { ClassAttributes } from "react";
import { useEffect } from "react";
import { useRef, useState } from "react";
import cn from "classnames";
import type { Placement } from "@floating-ui/react-dom-interactions";
import {
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useInteractions,
  useRole,
} from "@floating-ui/react-dom-interactions";

import type { Type } from "~/components/atoms/variables";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import ErrorComponent from "~/components/molecules/error";
import * as Menu from "~/components/organisms/menu";
import { clone } from "~/lib/clone";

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
  size?: "small" | "large" | "medium";
  width?: number | string;
  name?: string;
  required?: boolean;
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

export type SingleOrMultiSelectProps = MultiSelectProps | SingleSelectProps;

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

const loopOverOptions = (
  groups: GroupProps[],
  fn: (
    data: {
      group: GroupProps;
      groupIndex: number;
      option: ListOption;
      optionIndex: number;
    },
  ) => void | "break" | "continue",
) => {
  let broken = false;
  for (const groupIndex in groups) {
    if (broken) break;
    const group = groups[groupIndex];
    for (const optionIndex in group.options) {
      const option = group.options[optionIndex];

      const result = fn({
        group,
        groupIndex: parseInt(groupIndex),
        option,
        optionIndex: parseInt(optionIndex),
      });
      if (result === "break") {
        broken = true;
        break;
      }
      if (result === "continue") continue;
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
    size: selectSize,
    ref,
    width,
    name,
    required,
  }: SingleOrMultiSelectProps,
) => {
  const [visible, setVisible] = useState(false);
  const [customDefault, setCustomDefault] = useState(defaultValue);
  const [clearVisible, setClearVisible] = useState(false);
  const [customError, setError] = useState(error);

  useEffect(() => setError(error), [error]);

  const inputRef = useRef<HTMLDivElement | null>(null);
  const selectRef = useRef<HTMLDivElement | null>(null);

  const { x, y, reference, floating, strategy, context } = useFloating({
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
    useDismiss(context),
  ]);

  const onOptionToggle = (value?: string, selected?: boolean) => {
    if (!managedGroups) return;
    const tempGroups = [...managedGroups];
    const ismulti = isMultiSelect(multiple, onChange);
    const selectedValues: string[] = [];

    loopOverOptions(tempGroups, ({ option, optionIndex, groupIndex }) => {
      let updatedSelected: boolean | undefined;

      if (isDivider(option)) return "continue";
      if (ismulti) {
        if (value && value === option.value) {
          updatedSelected = selected;
          if (selected) selectedValues.push(option.value);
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
    });

    if (inputRef.current) inputRef.current.focus();

    if (ismulti) {
      onChange?.(selectedValues);
      setCustomDefault(undefined);
    } else {
      setCustomDefault(value);
      onChange?.(value, selected);
      !disableAutoClose && setVisible(false);
    }

    setGroups(tempGroups);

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

  useEffect(() => {
    const groups = getInitialGroups();
    setGroups(groups);
    setSelectedValue(getTextForOption(defaultValue, groups));
  }, [JSON.stringify(options), JSON.stringify(groups), defaultValue]);

  if (!managedGroups && !children) {
    throw new Error(
      "You must provide either groups, options or children to Select",
    );
  }

  const arrowChange = (down: true | false) => {
    if (!managedGroups) return;
    if (multiple) return;
    let active = 0, count = 0, activeSet = false;

    loopOverOptions(managedGroups, ({ option }) => {
      if (isDivider(option)) return "continue";
      if (option.value === customDefault || option.selected === true) {
        activeSet = true;
      }
      if (!activeSet) active++;
      count++;
    });

    // now setting
    let newActive = activeSet
      ? down ? active + 1 : active - 1
      : down
      ? 0
      : count - 1;
    // if (newActive >= count) newActive = 0;
    // if (newActive < 0) newActive = count - 1;
    // no wrapping
    if (newActive >= count) return;
    if (newActive < 0) newActive = 0;
    count = 0;

    loopOverOptions(managedGroups, ({ option }) => {
      if (isDivider(option)) return "continue";
      if (count === newActive) {
        onOptionToggle(option.value, false);
        return "break";
      }
      count++;
    });
  };

  const focusArrowChange = (down: true | false) => {
    if (!selectRef.current) return;
    const options = Array.from(
      selectRef.current.querySelectorAll(".option:not([aria-disabled])"),
    ) as HTMLDivElement[];
    let active = -1, activeSet = false, count = 0;

    for (const option of options) {
      if (document.activeElement === option) {
        activeSet = true;
        active = count;
        break;
      }
      count++;
    }

    const newActive = activeSet
      ? down ? active + 1 : active - 1
      : down
      ? 0
      : options.length - 1;

    options[newActive].focus();
  };

  return (
    <div
      className="select"
      onKeyDown={(e) => {
        if (e.code === "ArrowDown" || e.code === "ArrowUp") {
          e.preventDefault();
          const fn = visible ? focusArrowChange : arrowChange;
          fn(e.code === "ArrowDown");
        }
      }}
      style={{ width }}
    >
      <input
        type="hidden"
        onLoad={(e) => e.currentTarget.type = "text"}
        name={name}
        defaultValue={customDefault}
        required={required ?? undefined}
        style={{ display: "none" }}
        onInvalid={(e) => setError(e.currentTarget.validationMessage)}
      />

      {label
        ? (
          <>
            <span className="text pre-title">{label}</span>
            <Spacer y={0.25} />
          </>
        )
        : null}

      <noscript>
        {children ? children : managedGroups
          ? (
            <select
              className="select select-input input"
              defaultValue={selectedValue}
            >
              {managedGroups?.map((group, index) => {
                return (
                  <optgroup key={group.title || index} label={group.title}>
                    {(group.options
                      .filter((option) => !isDivider(option)) as OptionProps[])
                      .map((option) => {
                        return (
                          <option
                            key={option.value}
                            value={option.value}
                            disabled={option.disabled}
                          >
                            {option.text}
                          </option>
                        );
                      })}
                  </optgroup>
                );
              })}
            </select>
          )
          : null}
      </noscript>

      <div
        className={cn("input select-input iff-javascript-enabled", {
          disabled,
          valid,
          error: customError,
        }, selectSize === "medium" ? undefined : selectSize)}
        tabIndex={0}
        ref={(e) => {
          inputRef.current = e;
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
          {customError ? <Icons.Warn /> : null}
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

      {typeof customError === "string"
        ? (
          <>
            <Spacer y={.25} />
            <ErrorComponent>{customError}</ErrorComponent>
          </>
        )
        : null}

      <div
        ref={(ref) => {
          selectRef.current = ref;
          floating(ref);
        }}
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
          <Menu.Menu>
            {children ? children : managedGroups!.map((group, index) => (
              <>
                <Group
                  key={group.title || index}
                  {...group}
                  defaultValue={customDefault}
                  onToggle={onOptionToggle}
                />
                {addDividers && (index !== managedGroups!.length - 1)
                  ? <Menu.Divider />
                  : null}
              </>
            ))}
          </Menu.Menu>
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
    return <Menu.Divider />;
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
  if (groups) return clone(groups);
  if (options) {
    return [{
      options: clone(options),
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
    <Menu.Item
      className="option"
      role="option"
      disabled={disabled}
      onClick={() => onToggle?.(value, !selected)}
      onKeyDown={(e: any) => {
        if (e.code === "Enter" || e.key === " ") {
          onToggle?.(value, !selected);
        }
      }}
      prefix={selected ? <Icons.TickInline /> : null}
    >
      {text}
    </Menu.Item>
  );
};

export interface DividerProps {
  divider?: boolean;
}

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
      {title ? <Menu.Title>{title}</Menu.Title> : null}
      {options.map((option, index) => {
        const isdivider = isDivider(option);
        return (
          <OptionOrDivider
            key={isdivider ? index : option.value ?? index}
            option={option}
            defaultValue={defaultValue}
            onToggle={onToggle}
          />
        );
      })}
    </div>
  );
};

export default Select;
