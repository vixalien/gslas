import cn from "classnames";
import type { CSSProperties } from "react";
import { createElement } from "react";

export type Tag = "h1" | "h2" | "h3" | "h4" | "h5" | "p" | "small" | "span";

export type Modifier = "bold" | "italic" | "strike" | "underline";

export type ExtendedModifier =
  | "strong"
  | "em"
  | "s"
  | "u"
  | "bold"
  | "b"
  | "italic"
  | "strike"
  | "striketrough"
  | "underline"
  | "strike-through"
  | "del"
  | "deleted";

export type Elements = Partial<Record<Tag, boolean | undefined>>;

export type ModifierELements =
  & Elements
  & Partial<Record<ExtendedModifier, boolean | undefined>>;

const extendedToModifier = (
  extended: ExtendedModifier,
): Modifier | undefined => {
  const aliases = new Map<Modifier, string[]>([
    ["bold", ["strong", "b"]],
    ["italic", ["em", "i"]],
    ["strike", ["s", "strikethrough", "strike-through", "del", "deleted"]],
    ["underline", ["u"]],
  ]);

  let result;

  for (const [key, values] of aliases) {
    if (values.includes(extended) || key === extended) {
      result = key;
    }
  }

  return result as Modifier;
};

export interface TextProps {
  children: any;
  size?: number | string;
  weight?: number | string;
  color?: string;
  tag?: Tag;
  truncate?: boolean | number;
  align?: "left" | "center" | "right";
  format?: ExtendedModifier | ExtendedModifier[];
  style?: CSSProperties;
  className?: string;
}

const Text = (
  {
    tag,
    children,
    style,
    size,
    weight,
    color,
    format,
    truncate,
    align,
    className,
  }: TextProps,
) => {
  const realTag = extendedToModifier(tag as any) || tag || "span";

  let sizeProps: CSSProperties = {
    fontSize: size,
  };

  if (size && typeof size === "number") {
    const em = (size / 16);
    sizeProps = {
      fontSize: `${em}rem`,
      fontWeight: em >= 3 ? 700 : em > 1 ? 600 : 400,
      letterSpacing: em > 1 ? `${-0.02 * em}rem` : undefined,
      lineHeight: `${1 + em}rem`,
    };
  }

  return createElement(realTag, {
    style: {
      "--clamp": typeof truncate === "number" ? truncate : undefined,
      ...sizeProps,
      fontWeight: weight || sizeProps?.fontWeight,
      color,
      ...style,
    },
    className: cn(
      className,
      `text`,
      format && [format].flat().map(extendedToModifier).join(" "),
      align && `align-${align}`,
      {
        truncate: truncate === true,
        clamp: typeof truncate === "number",
      },
    ),
  }, children);
};

export default Text;
