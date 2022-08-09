import cn from "classnames";
import { CSSProperties } from "react";

type Direction = "row" | "column";

export interface ContainerProps {
  children: any;
  row?: boolean;
  flex?: number | string;
  gap?: number | string;
  direction?: [Direction, Direction, Direction];
  style?: CSSProperties,
}

const Container = ({ children, row, direction, flex, style, gap }: ContainerProps) => {
  return <div
    className={cn("container", {
      "sm-row": direction?.[0] ? direction[0] === "row" : row,
      "md-row": direction?.[1] ? direction[1] === "row" : row,
      "lg-row": direction?.[2] ? direction[2] === "row" : row,
    })}
    style={{
      flex: flex || 1,
      /// @ts-ignore custom prop
      "--gap-ratio": gap,
      ...style,
    }}
  >{children}</div>
}

export default Container;
