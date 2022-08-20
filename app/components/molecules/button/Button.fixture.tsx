import { useSelect, useValue } from "react-cosmos/fixture";

import type { ButtonProps } from ".";
import Button from ".";
import Container from "~/components/atoms/container";
import type { Type } from "~/components/atoms/variables";
import { types } from "~/components/atoms/variables";

const ButtonFixture = () => {
  const [text] = useValue("Text", { defaultValue: "Button" });
  const [shape] = useSelect("Shape", {
    options: ["square", "circle"],
  });
  const [size] = useSelect("Size", {
    options: ["medium", "small", "large"],
  });
  const [type] = useSelect("Type", {
    options: types,
  });
  const [variant] = useSelect("Variant", {
    options: ["default", "shadow", "ghost", "inline"],
  });
  const [loading] = useSelect("Loading", {
    options: ["true", "false"],
    defaultValue: "false",
  });
  const [disabled] = useSelect("Disabled", {
    options: ["true", "false"],
    defaultValue: "false",
  });
  const [width] = useValue("Width", {
    defaultValue: "",
  });

  return (
    <Button
      shape={shape}
      color={type as Type}
      variant={variant}
      loading={loading === "true"}
      disabled={disabled === "true"}
      width={width}
      size={size}
    >
      {text}
    </Button>
  );
};

const ButtonSet = (props: ButtonProps) => {
  return (
    <Container direction={["column", "row", "row"]}>
      {types.map((type) => {
        return <Button key={type} color={type as Type} {...props} />;
      })}
    </Container>
  );
};

const ButtonType = (props: ButtonProps) => {
  const variants = ["default", "shadow", "ghost", "inline"] as const;
  return (
    <Container direction={["column", "row", "row"]}>
      {variants.map((variant) => {
        return <Button key={variant} variant={variant} {...props} />;
      })}
    </Container>
  );
};

export default {
  Button: ButtonFixture,

  "Sizes": (
    <Container direction={["column", "row", "row"]} align="start">
      <Button size="small">Small</Button>
      <Button>Default</Button>
      <Button size="large">Large</Button>
    </Container>
  ),

  "Type - Default": <ButtonType color="surface">Button</ButtonType>,
  "Type - Primary": <ButtonType color="primary">Button</ButtonType>,
  "Type - Secondary": <ButtonType color="secondary">Button</ButtonType>,
  "Type - Success": <ButtonType color="success">Button</ButtonType>,
  "Type - Warning": <ButtonType color="warning">Button</ButtonType>,
  "Type - Error": <ButtonType color="error">Button</ButtonType>,

  "Variant - Default": <ButtonSet>Button</ButtonSet>,
  "Variant - Shadow": <ButtonSet variant="shadow">Button</ButtonSet>,
  "Variant - Ghost": <ButtonSet variant="ghost">Button</ButtonSet>,
  "Variant - Inline": <ButtonSet variant="inline">Button</ButtonSet>,

  "Disabled": <Button disabled>Button</Button>,

  "Fixed Width": <Button width={200}>Fixed Width</Button>,

  "Overflowing": (
    <Button width={200}>
      Overflowing text that is very long and should be truncated
    </Button>
  ),
};
