import cn from "classnames";
import { createElement, type CSSProperties } from "react";

type Breakpoint = "sm" | "md" | "lg" | "xl" | "default";

type ResponsiveProp<Item> =
  | Item
  | Partial<Record<Breakpoint, Item>>;

export interface StackProps {
  children?: any;
  as?:
    | "div"
    | "span"
    | "main"
    | "article"
    | "section"
    | "form"
    | "figure"
    | "label"
    | "header"
    | "li"
    | "a"
    | "footer"
    | "ul"
    | "fieldset";
  gap?: ResponsiveProp<number | string>;
  direction?: ResponsiveProp<CSSProperties["flexDirection"]>;
  align?: ResponsiveProp<CSSProperties["alignItems"]>;
  justify?: ResponsiveProp<CSSProperties["justifyContent"]>;
  flex?: ResponsiveProp<CSSProperties["flex"] | number>;
  className?: string;
  style?: CSSProperties;
  row?: boolean;
  column?: boolean;
  wrap?: boolean | CSSProperties["flexWrap"];
}

const getProp = <T extends string | number>(
  name: string,
  prop: ResponsiveProp<T | undefined>,
) => {
  const toString = (val: T | undefined): string | undefined => {
    if (typeof val === "number") return `${val}px`;
    else return val;
  };
  if (!prop) return undefined;
  if (typeof prop === "string" || typeof prop === "number") {
    return Object.fromEntries([
      [`--${name}`, toString(prop)],
    ]);
  }
  if (typeof prop === "object") {
    return Object.fromEntries([
      [`--sm-${name}`, toString(prop["sm"])],
      [`--md-${name}`, toString(prop["md"])],
      [`--lg-${name}`, toString(prop["lg"])],
      [`--xl-${name}`, toString(prop["xl"])],
      [`--${name}`, toString(prop["default"])],
    ]);
  }
};

const Stack = (
  {
    children,
    className,
    align,
    justify,
    as = "div",
    direction,
    flex,
    gap = 4,
    style,
    row = false,
    column = false,
    wrap,
  }: StackProps,
) => {
  return createElement(
    as,
    {
      className: cn("stack", className),
      style: {
        "--flex": flex,
        "--wrap": (wrap === true ? "wrap" : wrap) || undefined,
        ...getProp("justify", justify),
        ...getProp("align", align),
        ...getProp("direction", row ? "row" : column ? "column" : direction),
        ...getProp("card-gap", gap),
        ...style,
      },
    },
    children,
  );
};

export default Stack;
