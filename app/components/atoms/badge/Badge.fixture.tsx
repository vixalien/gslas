import { useSelect, useValue } from "react-cosmos/fixture";
import type { BadgeProps } from ".";
import Badge from ".";
import Container from "../container";
import { types } from "../variables";

const Badges = (
  { useTypes = true, ...props }: Omit<BadgeProps, "children"> & {
    useTypes?: boolean;
  },
) => {
  const data = ["1", "5", "50", "150", "500", "New"];

  return (
    <Container>
      {data.map((item, i) => {
        return (
          <Container align="left" key={item}>
            <Badge
              key={item}
              type={useTypes ? types[i] : undefined as any}
              {...props}
            >
              {item}
            </Badge>
          </Container>
        );
      })}
    </Container>
  );
};

const BadgeFixture = () => {
  const [type] = useSelect("Type", {
    options: types,
    defaultValue: "surface",
  });
  const [variant] = useSelect("Variant", {
    options: ["default", "contrast", "outline"],
    defaultValue: "default",
  });
  const [text] = useValue("Text", {
    defaultValue: "Badge",
  });

  return (
    <Badge variant={variant as any} type={type as any}>
      {text}
    </Badge>
  );
};

export default {
  "Badge": BadgeFixture,

  "Default": <Badges useTypes={false} />,

  "Types": <Badges />,

  "Contrast": <Badges variant="contrast" />,

  "Outline": <Badges variant="outline" />,
};
