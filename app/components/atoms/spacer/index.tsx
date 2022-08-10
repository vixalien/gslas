import cn from "classnames";

export interface SpacerProps {
  y?: number;
  x?: number;
}

const Spacer = ({ x, y }: SpacerProps) => {
  return (
    <div className="spacer" aria-hidden style={{
      marginTop: y ? y * 24 : undefined,
      marginLeft: x ? x * 24 : undefined,
    }} />
  );
};

export default Spacer;
