import cn from "classnames";
import { capitalize } from "written";
import Container from "~/components/atoms/container";
import Text from "~/components/atoms/text";
import type { Type } from "~/components/atoms/variables";

export interface NoteProps {
  children: any;
  label?: string | false;
  type?: Type;
  variant?: "default" | "fill" | "contrast";
  size?: "small" | "large" | "default";
  action?: any;
}

const Note = (
  { children, label, type = "surface", variant = "default", action, size }:
    NoteProps,
) => {
  const legibleTypes = ["success", "warning", "error"];
  if (!label && label != false) {
    if (legibleTypes.indexOf(type) >= 0) {
      label = capitalize(type);
    } else {
      label = "Note";
    }
  }

  return (
    <Container
      gap={0.5}
      direction={["column", "row", "row"]}
      justify="space-between"
      align="start"
      className={cn(
        "note",
        type,
        variant,
        size === "default" ? undefined : size,
      )}
    >
      <span style={{ flex: 1 }}>
        <Text format="bold">
          {label ? `${label}${children ? ":" : ""} ` : null}
        </Text>
        {children}
      </span>
      {action ? action : null}
    </Container>
  );
};

export default Note;
