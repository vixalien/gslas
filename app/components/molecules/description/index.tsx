import cn from "classnames";
import Icons from "~/components/atoms/icons";
import Stack from "~/components/atoms/stack";
import type { Column, Row } from "~/components/organisms/table";
import { getValue } from "~/components/organisms/table";
import Tooltip from "../tooltip";

export interface DescriptionProps {
  title: string;
  children: any;
  tooltip?: string;
  columnClassName?: string;
}

const Description = (
  { title, children, tooltip, columnClassName }: DescriptionProps,
) => {
  return (
    <div className={cn("description")}>
      <dl>
        <dt className={columnClassName}>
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
  { columns, row }: {
    columns: Column<T>[];
    row: T;
  },
) => {
  return (
    <Stack column>
      {columns
        .filter((column) => column.details !== false)
        .map((column, index) => {
          let value = getValue(column, row);

          if (!value && column.details === "present") return null;
          value = column.format ? column.format(value, row, true) : value;

          return (
            <Description
              key={column.key ?? column.header ?? index}
              title={column.header || "Data"}
              columnClassName={column.columnClassName}
            >
              {value}
            </Description>
          );
        })
        .filter((column) => column)}
    </Stack>
  );
};
