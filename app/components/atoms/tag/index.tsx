import cn from "classnames";
import Icons from "../icons";

export interface TagProps<T> {
  children: any;
  id?: T;
  onRemove?: (id?: T) => void;
}

const Tag = <T extends any>({ id, children, onRemove }: TagProps<T>) => {
  return (
    <span
      className={cn(
        "tag",
        { "no-remove": !onRemove },
      )}
    >
      <span className="content">{children}</span>
      {onRemove
        ? (
          <button onClick={() => onRemove(id)}>
            <Icons.CrossInline />
          </button>
        )
        : null}
    </span>
  );
};

export default Tag;
