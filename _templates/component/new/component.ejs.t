---
to: app/components/<%= type %>/<%= name %>/index.tsx
---
import cn from "classnames";

export interface <%= Name %>Props {
  children: any;
}

const <%= Name %> = ({ children }: <%= Name %>Props) => {
  return (
    <div className={
      cn("<%= name %>")
    }>
      {children}
    </div>
  );
};

export default <%= Name %>;
