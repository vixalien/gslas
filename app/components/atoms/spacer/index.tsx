import cn from "classnames";

export interface SpacerProps {
  y?: number;
  x?: number;
  multiply?: boolean | number;
}

const doMaths = (
  value: number | undefined,
  multiply: boolean | number | undefined,
) => {
  if (!value) return undefined;
  if (multiply === true || typeof multiply === "undefined") return value * 24;
  if (multiply === false) return value;
  return value * multiply;
};

const Spacer = ({ x, y, multiply }: SpacerProps) => {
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
