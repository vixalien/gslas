import { useEffect, useState } from "react";
import { Modifier, usePopper } from "react-popper";
import { Placement, VirtualElement } from "@popperjs/core";
import cn from "classnames";
import { debounce } from "lodash";

import { Type } from "../../atoms/variables";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";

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

const isMultiSelect = (multiple: boolean | undefined, _onChange: ToggleFunction | MultiChangeFunction | undefined): _onChange is MultiChangeFunction | undefined => {
  return multiple === true;
}

const getTextForOption = (value: string | undefined, groups?: GroupProps[]) => {
  if (!value || !groups) return;
  for (const group of groups) {
    for (const option of group.options) {
      if (!isDivider(option) && option.value === value) return option.text;
    }
  }
}

const applyMaxSize: Modifier<"applyMaxSize"> = {
  name: "applyMaxSize",
  enabled: true,
  phase: "beforeWrite",
  requires: ["maxSize"],
  fn({ state }) {
    const { height } = state.modifiersData.maxSize;
    state.styles.popper.maxHeight = `${height}px`;
  }
};

const sameWidth: Modifier<"sameWidth"> = {
  name: "sameWidth",
  enabled: true,
  phase: "beforeWrite",
  requires: ["computeStyles"],
  fn: ({ state }) => {
    state.styles.popper.width = `${state.rects.reference.width}px`;
  },
  effect: ({ state }) => {
    state.elements.popper.style.width = `${
      (state.elements.reference as any).offsetWidth
    }px`;
  }
};

const Select = (
  { label, position = "bottom-start", type = "surface", placeholder = "Select", options, groups, defaultValue, children, addDividers = true, multiple, onChange }: SingleOrMultiSelectProps,
) => {
  const [customDefault, setCustomDefault] = useState(defaultValue);
  const [visible, setVisible] = useState(false);
  const [referenceElement, setReferenceElement] = useState<HTMLElement | null>(
    null,
  );
  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [arrowElement, setArrowElement] = useState<HTMLElement | null>(null);
  const { styles, attributes, update } = usePopper(
    referenceElement,
    popperElement,
    {
      placement: "right",
      modifiers: [
        {
          name: "arrow",
          options: { element: arrowElement },
        },
        {
          name: "offset",
          options: {
            offset: [0, 10],
          },
        },
      ],
    },
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (update) {
        const debouncedUpdate = debounce(update);
        window.addEventListener("scroll", e => {
          console.log("scrolled");
          debouncedUpdate();
        });
      }

    }
  }, [])


  const onOptionToggle = (value?: string, selected?: boolean) => {
    console.log("onOptionToggle called", value, selected);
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
          console.log("is multi and", value, option.value)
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
        if (typeof updatedSelected === "boolean") (tempGroups[groupIndex].options[optionIndex] as OptionProps).selected = updatedSelected;
      }
    }

    if (ismulti) {
      onChange?.(selectedValues);
    } else {
      onChange?.(value, selected);
      hide();
    }

    setGroups(tempGroups);
    setCustomDefault(undefined);

    if (!ismulti && value) {
      setSelectedValue(getTextForOption(value, tempGroups));
    }
  }

  const [managedGroups, setGroups] = useState(getGroups({ options, groups, defaultValue, onToggle: onOptionToggle }));

  const [selectedValue, setSelectedValue] = useState(getTextForOption(defaultValue, managedGroups));

  if (!managedGroups && !children) throw new Error("You must provide either groups, options or children to Select");

  const show = () => {
    popperElement!.style.width = `${referenceElement?.offsetWidth}px`;
    update?.();
    setVisible(true);
  }

  const hide = () => setVisible(false);

  const toggle = () => visible ? hide() : show();

  return (
    <div className="select"
      onBlur={e => { !e.relatedTarget && hide() }}
    >
      {label ? <>
        <h5>{label}</h5>
        <Spacer y={0.25} />
      </> : null}

      <div
        className="input select-input"
        tabIndex={0}
        ref={setReferenceElement}
        onClick={toggle}
        onFocus={() => setTimeout(show, 200)}
        data-show={visible ? true : undefined}
      >
        <div className={cn("label", {
          "placeholder-shown": !selectedValue
        })}>
          {selectedValue || placeholder}
        </div>
        <div className="suffix">
          <Icons.DownInline />
        </div>
      </div>

      <div
        ref={setPopperElement}
        className={cn(
          "select-popper",
          type,
        )}
        style={styles.popper}
        data-show={visible ? "show" : undefined}
        tabIndex={visible ? 0 : -1}
        {...attributes.popper}
      >
        <div className="select-container">
          <div className="content">
            {children ? children : managedGroups!.map((group, index) => <>
              <Group key={group.title || index} {...group} defaultValue={customDefault} onToggle={onOptionToggle} />
              {addDividers && (index !== managedGroups!.length - 1) ? <Divider divider={true} /> : null}
            </>)}
          </div>
          <div
            className="arrow"
            ref={setArrowElement}
            style={styles.arrow}
            data-popper-arrow
          />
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

const OptionOrDivider = ({ option, defaultValue, onToggle }: OptionOrDividerProps) => {
  if (isDivider(option)) {
    return <Divider divider={option.divider} />;
  }
  return <Option selected={defaultValue ? option.value === defaultValue : false} onToggle={onToggle} {...option} />;
}

export const getGroups = ({ options, groups, defaultValue, onToggle }: Pick<SelectProps, "options" | "groups"> & { onToggle: ToggleFunction, defaultValue?: string }): GroupProps[] | undefined => {
  if (groups) return groups;
  if (options) return [{
    options,
    defaultValue,
    onToggle
  }];
}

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
  return <div className="option" role="option" tabIndex={0} aria-disabled={disabled} onClick={() => !disabled && onToggle?.(value, !selected)}>
    <span className="selected-check">{selected ? <Icons.TickInline /> : null}</span>{" "}
    <option value={value} disabled={disabled}>
      {text}
    </option>
  </div>;
}

export interface DividerProps {
  divider?: boolean;
}

const Divider = ({ divider }: DividerProps) => {
  if (!divider) return null;
  return <div className="divider" />;
}

export interface GroupProps {
  title?: any;
  options: ListOption[];
  defaultValue?: string;
  onToggle?: ToggleFunction;
}

const isDivider = (item: ListOption): item is DividerProps => {
  return (item as DividerProps).divider === true;
}

export const Group = ({ title, options, defaultValue, onToggle }: GroupProps) => {
  return <div>
    <h5>
      <span>{title}</span>
    </h5>
    {options.map((option, index) => <OptionOrDivider key={index} option={option} defaultValue={defaultValue} onToggle={onToggle} />)}
  </div>;
}

export default Select;
