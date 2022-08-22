import cn from "classnames";
import Icons from "~/components/atoms/icons";
import Stack from "~/components/atoms/stack";
import { Row, Column, KeyColumn, getKey, getValue } from "~/components/organisms/table";
import Tooltip from "../tooltip";

export interface DescriptionProps {
  title: string;
  children: any;
  tooltip?: string;
}

const Description = ({ title, children, tooltip }: DescriptionProps) => {
  return (
    <div className={cn("description")}>
      <dl>
        <dt>
          {title} {tooltip
            ? (
              <Tooltip text={tooltip}>
                <Icons.Info />
              </Tooltip>
            )
            : null}
        </dt>
        <dd>{children}</dd>
      </dl>
    </div>
  );
};

export default Description;

export const Keyset = <T extends Row>(
  { columns, row, keyColumn }: {
    columns: Column[];
    row: T;
    keyColumn?: KeyColumn<T>;
  },
) => {
  return (
    <Stack column>
      {columns
        .filter((column) => column.details !== false)
        .map((column, index) => {
          return (
            <Description
              key={getKey(keyColumn, row) ?? index}
              title={column.header || "Data"}
            >
              {getValue(column, row)}
            </Description>
          );
        })}
    </Stack>
  );
};
