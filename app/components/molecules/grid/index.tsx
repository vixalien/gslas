import cn from "classnames";

export interface GridProps {
  children: any;
  gap?: string;
  maxWidth?: string;
  cardSize?: string;
  cardWidth?: string;
}

const Grid = ({ children, gap, maxWidth, cardSize, cardWidth }: GridProps) => {
  const style = {
    "--gap": gap,
    "--max-width": maxWidth,
    "--card-size": cardSize,
    "--card-width": cardWidth,
  };

  return (
    /// @ts-ignore style is all custom props
    <div className={cn("grid")} style={style}>
      {children}
    </div>
  );
};

export default Grid;
