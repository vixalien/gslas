export interface SpacerProps {
  y?: boolean | number;
  x?: boolean | number;
  multiply?: boolean | number;
  block?: boolean | number;
  inline?: boolean | number;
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
  const spacingInline = y ?? inline ?? false;

  return (
    <div
      className="spacer"
      aria-hidden
      style={{
        marginTop: doMaths(x ?? block ?? !spacingInline, multiply),
        marginLeft: doMaths(spacingInline, multiply),
      }}
    />
  );
};

export default Spacer;
