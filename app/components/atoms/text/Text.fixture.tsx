import { createElement } from "react";
import { useSelect } from "react-cosmos/fixture";

import type { ExtendedModifier, Tag } from ".";
import Text from ".";
import Container from "../container";

const tags = ["h1", "h2", "h3", "h4", "h5", "p", "small"];
const modifiers = ["bold", "italic", "strike", "underline"];

const Element = () => {
  const [tag] = useSelect("Tag", {
    options: tags,
    defaultValue: "p",
  });
  const [modifier] = useSelect("Modifier", {
    options: modifiers,
    defaultValue: "",
  });

  return (
    <Text tag={tag as Tag} format={modifier as ExtendedModifier}>Text</Text>
  );
};

const mapProp = (prop: string, values: any[], children: any) => {
  return (
    <Container gap={.5}>
      {values.map((value) => {
        return createElement(Text, {
          key: value,
          [prop]: value,
          children,
        }, children);
      })}
    </Container>
  );
};

const text = "The quick brown fox jumps over the lazy brown duck. ";
const shortText = "The quick brown fox";

export default {
  Text: Element,

  Tags: mapProp("tag", tags, text),

  Modifiers: mapProp("format", modifiers, text),

  Sizes: mapProp("size", [48, 32, 24, 20, 16, 14, 12, 10], text),

  Weights: mapProp(
    "weight",
    [900, 800, 700, 600, 500, 400, 300, 200, 100],
    text,
  ),

  "Multiple Modifiers": (
    <Text format={["bold", "italic", "strike", "underline"]}>
      This text has all 4 modifiers
    </Text>
  ),

  Truncate: <Text truncate style={{ maxWidth: 200 }}>{text}</Text>,

  Clamp: <Text truncate={2}>{text.repeat(5)}</Text>,

  Align: (
    <Container>
      <Text align="center">{shortText}</Text>
      <Text align="left">{shortText}</Text>
      <Text align="right">{shortText}</Text>
    </Container>
  ),

  "Unordered List": (
    <ul>
      <li>One</li>
      <li>Two</li>
      <li>Three</li>
    </ul>
  ),

  "Ordered List": (
    <ol>
      <li>One</li>
      <li>Two</li>
      <li>Three</li>
    </ol>
  ),

  "Definition List": (
    <dl>
      <dt>One</dt>
      <dd>Un</dd>
      <dt>Two</dt>
      <dd>Deux</dd>
      <dt>Three</dt>
      <dd>Trois</dd>
    </dl>
  ),
};
