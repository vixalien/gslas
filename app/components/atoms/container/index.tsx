import cn from "classnames";
import { CSSProperties, HTMLAttributes } from "react";

type Direction = "row" | "column";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: any;
  row?: boolean;
  flex?: number | string;
  gap?: number | string;
  direction?: [Direction, Direction, Direction];
  style?: CSSProperties;
  align?: "center" | "left" | "right" | "stretch" | CSSProperties["alignItems"];
  className?: string;
  justify?: CSSProperties["justifyContent"];
}

const alignMap = new Map<ContainerProps["align"], string>([
  ["center", "center"],
  ["stretch", "stretch"],
  ["left", "flex-start"],
  ["right", "flex-end"],
]);

const Container = (
  {
    children,
    row,
    direction,
    flex,
    style,
    gap,
    align,
    className,
    justify,
    ...props
  }: ContainerProps,
) => {
  return (
    <div
      className={cn("container", {
        "sm-row": direction?.[0] ? direction[0] === "row" : row,
        "md-row": direction?.[1] ? direction[1] === "row" : row,
        "lg-row": direction?.[2] ? direction[2] === "row" : row,
      }, className)}
      style={{
        flex: flex || 1,
        /// @ts-ignore custom prop
        "--align": alignMap.get(align) || align,
        /// @ts-ignore custom prop
        "--gap-ratio": gap,
        justifyContent: justify,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
