import _ from "lodash";
import { Fragment } from "react";
import type { FormProps as RemixFormProps } from "@remix-run/react";
import { Form as RemixForm, useTransition } from "@remix-run/react";
import type { ZodIssue } from "zod";

import type { CheckboxProps } from "~/components/atoms/checkbox";
import Checkbox from "~/components/atoms/checkbox";
import type { RadioGroupProps, RadioItemProps } from "~/components/atoms/radio";
import RadioItem, { RadioGroup } from "~/components/atoms/radio";
import type { StackProps } from "~/components/atoms/stack";
import Stack from "~/components/atoms/stack";
import {
  InputProps,
  Textarea,
  TextareaProps,
} from "~/components/molecules/input";
import Input from "~/components/molecules/input";
import type { SelectProps } from "~/components/molecules/select";
import Select from "~/components/molecules/select";
import type { SwitchProps } from "~/components/molecules/switch";
import Switch from "~/components/molecules/switch";
import type { ButtonProps } from "~/components/molecules/button";
import Button from "~/components/molecules/button";
import type { SpacerProps } from "~/components/atoms/spacer";
import Spacer from "~/components/atoms/spacer";
import type { ToggleProps } from "~/components/atoms/toggle";
import Toggle from "~/components/atoms/toggle";

import type { ParsedData, ValidationError } from "~/lib/data";

export interface BaseSchemaItem {
  name: string;
  label: string;
  required?: boolean;
  component?: string;
  disabled?: boolean;
  noDefault?: true;
}

export type InputSchemaItem = BaseSchemaItem & InputProps & {
  component: "input";
};

export type TextareaSchemaItem = BaseSchemaItem & TextareaProps & {
  component: "textarea";
};

export type SelectSchemaItem = BaseSchemaItem & SelectProps & {
  component: "select";
};

export type CheckboxSchemaItem = BaseSchemaItem & CheckboxProps & {
  component: "checkbox";
};

export type RadioGroupSchemaItem = BaseSchemaItem & RadioGroupProps & {
  component: "radio-group";
  radios: RadioItemProps[];
};

export type SwitchSchemaItem = BaseSchemaItem & SwitchProps & {
  component: "switch";
};

export type ToggleSchemaItem = BaseSchemaItem & ToggleProps & {
  component: "toggle";
};

export type ButtonSchemaItem =
  & Omit<BaseSchemaItem, "required" | "label">
  & ButtonProps
  & {
    component: "button";
    submitting?: any;
  };

export type SpacerSchemaItem = Pick<BaseSchemaItem, "name"> & SpacerProps & {
  component: "spacer";
};

export type SchemaSchemaItem =
  & Omit<BaseSchemaItem, "label" | "required" | "disabled">
  & Omit<StackProps, "children">
  & {
    component: "schema";
    schema: FormSchemaItem[];
    data?: ParsedData<any>;
  };

export type ChildrenSchemaItem = Omit<BaseSchemaItem, "label"> & {
  component: "children";
  children: any;
};
export type FormSchemaItem =
  | SchemaSchemaItem
  | InputSchemaItem
  | TextareaSchemaItem
  | SelectSchemaItem
  | CheckboxSchemaItem
  | RadioGroupSchemaItem
  | SwitchSchemaItem
  | ButtonSchemaItem
  | SpacerSchemaItem
  | ToggleSchemaItem
  | ChildrenSchemaItem;

const RenderItem = <Data extends {}>(
  { data, ...props }: FormSchemaItem & {
    data?: ParsedData<Data>;
  },
) => {
  const transition = useTransition();

  if (props.component === "children") {
    return props.children;
  }

  const value =
    (data?.hasValues ? data.values?.[props.name as keyof Data] : undefined) as
      | string
      | undefined;

  let error: ZodIssue | undefined = undefined;
  if (data?.hasErrors && data?.errorType && (data.errorType = "validation")) {
    error = (data.errors as ValidationError<keyof Data>["errors"])[
      props.name as keyof Data
    ];
  }

  const getProps = <
    T extends {} = {},
    Item extends Omit<BaseSchemaItem, "label"> = FormSchemaItem,
    V extends keyof Item | undefined = undefined,
  >(props: Item, omit?: (keyof Item)[]) => {
    const { component, ...otherProps } = props;
    return {
      ..._.omit(otherProps, ["noDefault", ...(omit || [])]),
      disabled:
        (transition.state === "submitting" ? true : otherProps.disabled) ??
          false,
    } as
      & Omit<BaseSchemaItem, "component" & V>
      & T
      & {
        disabled: boolean;
      };
  };

  switch (props.component) {
    case "checkbox":
      return (
        <Checkbox
          defaultChecked={!!value}
          {...getProps(props, ["label"])}
          children={props.label}
        />
      );
    case "input":
      return (
        <Input
          error={error?.message}
          defaultValue={props?.noDefault ? undefined : value}
          {...getProps<InputProps>(props)}
        />
      );
    case "textarea":
      return (
        <Textarea
          error={error?.message}
          defaultValue={props?.noDefault ? undefined : value}
          {...getProps<TextareaProps>(props)}
        />
      );
    case "radio-group":
      return (
        <RadioGroup value={value} {...getProps(props, ["radios"])}>
          <Stack>
            {props.radios.map((radio) => {
              return (
                <Stack key={radio.value}>
                  <RadioItem {...radio} />
                </Stack>
              );
            })}
          </Stack>
        </RadioGroup>
      );
    case "select":
      return (
        <Select
          defaultValue={props?.noDefault ? undefined : value}
          error={error?.message}
          {...getProps(props)}
        />
      );
    case "switch":
      return (
        <Switch
          error={error?.message}
          active={value}
          {...getProps(props)}
        />
      );
    case "button":
      return (
        <Button
          defaultValue={value}
          {...getProps(props, ["children", "submitting"])}
        >
          {transition.state === "submitting" && props.submitting
            ? props.submitting
            : props.children}
        </Button>
      );
    case "spacer":
      return <Spacer {...getProps(props)} />;
    case "toggle":
      return (
        <Toggle
          defaultChecked={props.hasOwnProperty("checked") ? undefined : !!value}
          error={error?.message}
          {...getProps(props)}
        />
      );
    case "schema":
      return <SchemaItem data={data} {...getProps(props)} />;
  }
};

const SchemaItem = (
  {
    schema,
    component,
    data,
    gap = 12,
    direction = "column",
    align = "stretch",
    ...props
  }: SchemaSchemaItem,
) => {
  const remergedProps: StackProps = { ...props, gap, direction, align };

  return (
    <Stack as="fieldset" {...remergedProps}>
      {schema.map((item) => {
        return (
          <Fragment
            key={item.name}
          >
            <RenderItem {...item} data={data} />
          </Fragment>
        );
      })}
    </Stack>
  );
};

export interface FormProps<Data extends {}> extends RemixFormProps {
  schema: FormSchemaItem[];
  children?: any;
  data?: ParsedData<Data>;
}

const Form = <Data extends {}>(
  { schema, children, data, ...props }: FormProps<Data>,
) => {
  return (
    <RemixForm {...props}>
      <RenderItem
        component="schema"
        schema={schema}
        name="rootSchema"
        data={data}
      />
      {children}
    </RemixForm>
  );
};

export default Form;
