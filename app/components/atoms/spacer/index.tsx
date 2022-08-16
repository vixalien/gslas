import cn from "classnames";

export interface SpacerProps {
  y?: boolean | number;
  x?: boolean | number;
  multiply?: boolean | number;
  block?: boolean;
  inline?: boolean;
}

const doMaths = (
  value: boolean | number | undefined,
  multiply: boolean | number | undefined,
) => {
  if (!value) return undefined;
  if (value === true) value = 1;
  if (multiply === true || typeof multiply === "undefined") return value * 24;
  if (multiply === false) return value;
  return value * multiply;
};

const Spacer = ({ x, y, multiply, block, inline }: SpacerProps) => {
  if (block && !x) x = block;
  if (inline && !y) y = block;

  return (
    <div
      className="spacer"
      aria-hidden
      style={{
        marginTop: doMaths(y, multiply),
        marginLeft: doMaths(x, multiply),
      }}
    />
  );
};

export default Spacer;
