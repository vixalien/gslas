import cn from "classnames";
import type { Type } from "../variables";

export interface LoadingProps {
  children?: any;
  type?: Type;
  size?: string;
}

const Loading = ({ children, type, size }: LoadingProps) => {
  return (
    <div className="loading-container">
      {children}
      {/* @ts-expect-error */}
      <div className={cn("loading", type)} style={{ "--size": size }}>
        <div className="loading-dot loading-dot-1" />
        <div className="loading-dot loading-dot-2" />
        <div className="loading-dot loading-dot-3" />
      </div>
    </div>
  );
};

export default Loading;
