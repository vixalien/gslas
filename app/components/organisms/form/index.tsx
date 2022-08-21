import cn from "classnames";
import _ from "lodash";
import { ChangeEvent, Fragment } from "react";
import {
  Form as RemixForm,
  FormProps as RemixFormProps,
  useTransition,
} from "@remix-run/react";

import Checkbox, { CheckboxProps } from "~/components/atoms/checkbox";
import RadioItem, {
  RadioGroup,
  RadioGroupProps,
  RadioItemProps,
} from "~/components/atoms/radio";
import Stack, { StackProps } from "~/components/atoms/stack";
import Input, { InputProps } from "~/components/molecules/input";
import Select, {
  GroupProps,
  OptionProps,
  SelectProps,
} from "~/components/molecules/select";
import Switch, { SwitchItem, SwitchProps } from "~/components/molecules/switch";
import Button, { ButtonProps } from "~/components/molecules/button";
import { ParsedData, ValidationError } from "~/lib/data";
import { ZodIssue } from "zod";

export interface BaseSchemaItem {
  name: string;
  label: string;
  required?: boolean;
  component?: string;
  disabled?: boolean;
}

export type InputSchemaItem = BaseSchemaItem & InputProps & {
  component: "input";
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

export type ButtonSchemaItem =
  & Omit<BaseSchemaItem, "required" | "label">
  & ButtonProps
  & {
    component: "button";
    submitting?: any;
  };

export type SchemaSchemaItem =
  & Omit<BaseSchemaItem, "label" | "required" | "disabled">
  & StackProps
  & {
    component: "schema";
    schema: FormSchemaItem[];
    data?: ParsedData<any>;
  };

export type FormSchemaItem =
  | InputSchemaItem
  | SelectSchemaItem
  | CheckboxSchemaItem
  | RadioGroupSchemaItem
  | SwitchSchemaItem
  | SchemaSchemaItem
  | ButtonSchemaItem;

const RenderItem = <Data extends {}>(
  { data, ...props }: FormSchemaItem & {
    data?: ParsedData<Data>;
  },
) => {
  const transition = useTransition();

  let error: ZodIssue | undefined = undefined;
  if (data?.hasErrors && data?.errorType && (data.errorType = "validation")) {
    error =
      (data.errors as ValidationError<keyof Data>["errors"])[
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
      ..._.omit(otherProps, omit || []),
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
      return <Checkbox {...getProps(props)} />;
    case "input":
      return <Input error={error?.message} {...getProps<InputProps>(props)} />;
    case "radio-group":
      return (
        <RadioGroup {...getProps(props, ["radios"])}>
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
      return <Select error={error?.message} {...getProps(props)} />;
    case "switch":
      return <Switch {...getProps(props)} />;
    case "button":
      const { submitting, children } = props;
      return (
        <Button {...getProps(props, ["children", "submitting"])}>
          {transition.state === "submitting" && submitting
            ? submitting
            : children}
        </Button>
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
  children: any;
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
