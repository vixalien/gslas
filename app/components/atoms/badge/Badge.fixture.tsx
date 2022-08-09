import { useSelect, useValue } from "react-cosmos/fixture";
import Badge, { BadgeProps } from ".";
import Container from "../container";

const allTypes = ["primary", "secondary", "success", "error", "warning"];

const Badges = ({ types = true, ...props }: (Omit<BadgeProps, "children"> & { types?: boolean })) => {
  const data = ["1", "5", "50", "150", "New"];

  return <Container>
    {data.map((item, i) => {
      return <Container align="left">
        <Badge key={item} type={types ? allTypes[i] : undefined as any} {...props}>{item}</Badge>
      </Container>
    })}
  </Container>
}

const BadgeFixture = () => {
  const [type] = useSelect("Type", {
    options: allTypes,
    defaultValue: "primary",
  });
  const [variant] = useSelect("Variant", {
    options: ["default", "contrast", "outline"],
    defaultValue: "default"
  });
  const [text] = useValue("Text", {
    defaultValue: "Badge"
  })

  return <Badge variant={variant as any} type={type as any}>
    {text}
  </Badge>
}

export default {
  "Badge": BadgeFixture,

  "Default": <Badges types={false} />,

  "Types": <Badges />,

  "Contrast": <Badges variant="contrast" />,

  "Outline": <Badges variant="outline" />,
}
