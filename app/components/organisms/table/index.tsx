import cn from "classnames";
import type { TdHTMLAttributes } from "react";
import { useEffect, useMemo, useState } from "react";
import Badge from "~/components/atoms/badge";
import Checkbox from "~/components/atoms/checkbox";
import Container from "~/components/atoms/container";
import Icons, { Icon } from "~/components/atoms/icons";
import Popover from "~/components/molecules/popover";
import { clone } from "~/lib/clone";

type SortFunction = (a: Row, b: Row, sort: "asc" | "desc") => number;

export interface Column<T extends Row = Row> {
  accessor?: string;
  key?: string;
  header?: string;
  numeral?: boolean;
  align?: "center" | "left" | "right";
  columnClassName?: string;
  fixedWidth?: number;
  getValue?: (row: T) => any;
  sort?: boolean | SortFunction;
  ellipsis?: boolean;
  expandable?: boolean;
  format?: (value: any, row: T, details: boolean | "present") => any;
  details?: boolean | "present";
  table?: boolean;
}

export interface Row extends Record<string, any> {
  disableSelection?: boolean;
  subRows?: (Record<string, any> & { disableSelection?: boolean })[];
}

export type HeaderActions<T extends Row = Row> = (
  rows: T[],
  allRows: T[],
) => any;
export type RowActions<T extends Row = Row> = (
  row: T,
) => any;

export type FilterFunction<T extends Row> = (rows: T[]) => T[];

export interface TableProps<T extends Row = Row> {
  caption?: string;
  columns: Column<T>[];
  rows?: T[];
  placeholder?: boolean;
  empty?: any;
  fixed?: boolean;
  sortable?: boolean;
  defaultRows?: number;
  header?: boolean;
  overflow?: boolean | number;
  selectable?: boolean;
  onSelectionChange?: (rows: T[]) => void;
  headerActions?: HeaderActions<T>;
  rowActions?: RowActions<T>;
  filters?: FilterFunction<T>[];
  children?: any;
  keyColumn?: KeyColumn<T>;
}

export type KeyColumn<T extends Row> = string | ((data: T) => string | number);

export const getKey = <T extends Row>(keyColumn?: KeyColumn<T>, row?: T) => {
  if (!row) return null;
  if (!keyColumn) return row["id"]?.toString() || null;
  if (typeof keyColumn === "function") {
    return keyColumn(row);
  }
  if (row[keyColumn]) return row[keyColumn];
};

export const getValue = <T extends Row>(column: Column<T>, row: T) => {
  return column.getValue
    ? column.getValue(row)
    : column.accessor
    ? row[column.accessor]
    : null;
};

interface RowProps<T extends Row = Row>
  extends TdHTMLAttributes<HTMLTableCellElement> {
  canExpand?: boolean;
  columns: Column<T>[];
  row: T;
  trClassName?: string;
  selectable?: boolean;
  selected?: boolean;
  selectDisabled?: boolean;
  onToggleSelect?: () => void;
  headerActions?: HeaderActions<T>;
  rowActions?: RowActions<T>;
}

const TableRow = <T extends Row>(
  {
    canExpand,
    columns,
    row,
    className,
    trClassName,
    style,
    selectable,
    selected,
    onToggleSelect,
    selectDisabled = false,
    rowActions,
    headerActions,
    ...props
  }: RowProps<T>,
) => {
  return (
    <tr
      className={cn(trClassName, {
        "expandable-row": canExpand,
      })}
    >
      {selectable
        ? (
          <td className="box-cell" key="select-column">
            <Container align="center">
              {!selectDisabled
                ? <Checkbox checked={selected} onChange={onToggleSelect} />
                : null}
            </Container>
          </td>
        )
        : null}
      {columns
        .filter((col) => col.table !== false)
        .map((column, index) => {
          let value = getValue(column, row);
          value = column.format ? column.format(value, row, false) : value;

          return (
            <>
              <td
                className={cn(className, {
                  ellipsis: column.ellipsis,
                  numeral: column.numeral,
                })}
                key={column.key ?? column.header ?? index}
                style={{
                  /// @ts-expect-error css property
                  "--align": column.align ??
                    (column.numeral ? "right" : undefined),
                  width: column.fixedWidth,
                  ...style,
                }}
                {...props}
              >
                {value}
              </td>
            </>
          );
        })}
      {rowActions
        ? (
          <td>
            <MenuPopover
              header={false}
              data={row}
              actions={rowActions}
            />
          </td>
        )
        : headerActions
        ? <td />
        : null}
    </tr>
  );
};

const getSortedRows = <T extends Row>(
  sort: "asc" | "desc" | null,
  rows: T[],
  column: Column<T> | null,
) => {
  if (!column) return rows;

  const sortFn = (aRow: T, bRow: T) => {
    const a = getValue(column, aRow), b = getValue(column, bRow);
    if (!a || !b) return 0;
    let ret = a > b ? 1 : -1;
    if (sort === "desc") ret = -ret;
    return ret;
  };

  return sort === null ? rows : clone(rows).sort(
    typeof column.sort === "function"
      ? (a: T, b: T) => (column.sort as SortFunction)(a, b, sort!)
      : sortFn,
  );
};

type MenuPopoverProps<T extends Row = Row> = {
  header: true;
  actions:
    | HeaderActions<T>
    | undefined;
  data: T[];
  rows: T[];
} | {
  header: false;
  actions: RowActions<T> | undefined;
  data: T;
};

const MenuPopover = <T extends Row = Row>(props: MenuPopoverProps<T>) => {
  const data = useMemo(
    () => {
      if (!props.actions) return;
      return props.header
        ? props.actions(props.data, props.rows)
        : props.actions(props.data);
    },
    [props],
  );

  if (!props.actions || !data) return <></>;

  return (
    <Popover
      trigger={
        <Container align="center" className="row-popover-trigger">
          {props.header && props.data.length
            ? <Badge variant="outline">{props.data.length}</Badge>
            : <Icon icon="Options (Vertical)" />}
        </Container>
      }
      floatingPointerDown={true}
    >
      <div className="row-popover">
        {data}
      </div>
    </Popover>
  );
};

const Table = <T extends Row>(
  {
    caption,
    columns,
    rows,
    placeholder,
    empty = "No rows to display",
    fixed = false,
    sortable = false,
    header = true,
    defaultRows,
    overflow,
    selectable,
    onSelectionChange,
    headerActions,
    rowActions,
    filters = [],
    children,
    keyColumn,
  }: TableProps<T>,
) => {
  const [sortedRows, setSortedRows] = useState(rows);
  const [sortState, setSortState] = useState<{
    column: Column<T> | null;
    sort: "asc" | "desc" | null;
  }>({
    column: null,
    sort: null,
  });

  const sort = (column: Column<T>) => {
    if (!rows) return;
    let newSort: "asc" | "desc" | null;
    if (column === sortState.column) {
      switch (sortState.sort) {
        case "asc":
          newSort = "desc";
          break;
        case "desc":
          newSort = null;
          break;
        case null:
          newSort = "asc";
          break;
      }
    } else {
      newSort = "asc";
    }
    setSortState({
      column: newSort === null ? null : column,
      sort: newSort,
    });
    setSortedRows(getSortedRows(newSort, rows, column));
  };

  const [expandedRows, setExpandedRows] = useState<{
    prop: string | undefined;
    value: string;
  }[]>([]);

  const getRowData = (
    columns: Column<T>[],
    row: T,
  ): [false] | [
    true,
    {
      expandedIndex: number;
      expandedRow: { prop: string | undefined; value: any };
      index: number;
      column: Column<T>;
    },
  ] => {
    const column = columns.find((column) => column.expandable === true);
    if (!column || (!row.subRows || row.subRows.length <= 0)) {
      return [false];
    }

    const columnIndex = columns.findIndex((column) => column);
    const expandedRow = {
      prop: column.accessor,
      value: column.getValue
        ? column.getValue(row)
        : column.accessor
        ? row[column.accessor]
        : undefined,
    };
    const expandedIndex = expandedRows.findIndex((item) => {
      return item.prop === expandedRow.prop && item.value === expandedRow.value;
    });
    return [true, {
      expandedIndex,
      expandedRow,
      index: columnIndex!,
      column,
    }];
  };

  const toggleExpandRow = (columns: Column<T>[], row: T) => {
    const [canExpand, props] = getRowData(columns, row);
    if (!canExpand) return;
    const { expandedIndex, expandedRow } = props;
    let newExpandedRows;
    if (expandedIndex >= 0) {
      newExpandedRows = expandedRows.filter((_, index) =>
        index !== expandedIndex
      );
    } else {
      newExpandedRows = [...expandedRows, expandedRow];
    }
    setExpandedRows(newExpandedRows);
  };

  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const toggleSelect = (row: T) => {
    const isSelected =
      selectedRows.findIndex((matchedRow) => matchedRow === row) >= 0;
    let newRows: T[] = [...selectedRows];
    if (isSelected) {
      newRows = selectedRows.filter((matchedRow) => matchedRow !== row);
    } else {
      newRows.push(row);
    }
    let newAllSelected: "indeterminate" | boolean;
    if (
      newRows.length ===
        sortedRows?.filter((row) => !row.disableSelection)?.length
    ) {
      newAllSelected = true;
    } else if (newRows.length === 0) {
      newAllSelected = false;
    } else {
      newAllSelected = "indeterminate";
    }
    setAllSelected(newAllSelected);
    setSelectedRows(newRows);
    onSelectionChange?.(newRows);
  };

  const toggleSelectAll = () => {
    let toSelectAll = false;
    if (allSelected === "indeterminate" || allSelected === false) {
      toSelectAll = true;
    }
    const allRows = sortedRows?.map((row) => row.subRows ? row.subRows : row)
      .flat() as T[] ?? [];
    setSelectedRows(toSelectAll ? allRows : []);
    setAllSelected(toSelectAll);
    onSelectionChange?.(toSelectAll ? allRows : []);
  };

  const [allSelected, setAllSelected] = useState<"indeterminate" | boolean>(
    false,
  );

  const [filteredRows, setFilteredRows] = useState(sortedRows);

  useEffect(() => {
    setFilteredRows(
      filters.reduce((rows, filter) => filter(rows), sortedRows ?? []),
    );
  }, [sortedRows, filters]);

  useEffect(() => setSortedRows(rows), [rows]);

  return (
    <>
      {children ?? null}
      <div
        className="table"
        style={{
          /// @ts-expect-error css property
          "--rows": (rows?.length ? rows?.length : defaultRows) || 1,
        }}
      >
        <table
          className={cn({
            fixed,
          })}
          style={{
            /// @ts-expect-error css property
            "--width": typeof overflow === "number" ? `${overflow}px` : null,
            minWidth: overflow === false ? "auto" : undefined,
            overflow: overflow === false ? "initial" : undefined,
          }}
        >
          <caption>{caption}</caption>
          {header
            ? (
              <thead>
                <tr>
                  {selectable
                    ? (
                      <th className="box-cell">
                        {filteredRows?.length !== 0
                          ? (
                            <Container align="center">
                              <Checkbox
                                checked={allSelected}
                                onChange={toggleSelectAll}
                              />
                            </Container>
                          )
                          : null}
                      </th>
                    )
                    : null}
                  {columns
                    .filter((col) => col.table !== false)
                    .map((column, index) => {
                      const canSort = sortable === true &&
                        column.sort !== false;
                      const align = column.align ??
                        (column.numeral ? "right" : undefined);
                      return (
                        <th
                          key={column.key ?? column.header ?? index}
                          className={cn(column.columnClassName)}
                          style={{
                            /// @ts-expect-error css property
                            "--align": align,
                            width: column.fixedWidth,
                          }}
                          onClick={(e) => {
                            if (!canSort) return;
                            sort(column);
                          }}
                        >
                          <span
                            className={cn("sortable-header", {
                              sortable: canSort,
                            })}
                            style={{
                              flexDirection: align === "right"
                                ? "row-reverse"
                                : undefined,
                            }}
                          >
                            <span>{column.header}</span>
                            {canSort
                              ? (
                                <span
                                  className={cn("sort-arrow", {
                                    inverted: sortState.sort === "desc",
                                  })}
                                >
                                  {sortState.column === column
                                    ? <Icons.DownArrow />
                                    : null}
                                </span>
                              )
                              : null}
                          </span>
                        </th>
                      );
                    })}
                  {headerActions
                    ? (
                      <th className="box-cell">
                        <Container>
                          <MenuPopover
                            header={true}
                            data={selectedRows ?? []}
                            actions={headerActions}
                            rows={rows ?? []}
                          />
                        </Container>
                      </th>
                    )
                    : rowActions
                    ? <th className="box-cell" />
                    : null}
                </tr>
              </thead>
            )
            : null}
          {(filteredRows || (defaultRows && (placeholder || empty)))
            ? (
              <tbody>
                {filteredRows
                  ? filteredRows.map((row, index) => {
                    const selected = selectedRows.findIndex((mRow) =>
                      mRow === row
                    ) >= 0;
                    const [canExpand, props] = getRowData(
                      columns,
                      row,
                    );

                    if (canExpand) {
                      const { expandedIndex, column } = props;
                      const isExpanded = expandedIndex >= 0;
                      const value = getValue(column, row);
                      let sortedRows: T[] | null;
                      if (isExpanded && row.subRows && row.subRows.length > 0) {
                        sortedRows = getSortedRows(
                          sortState.sort,
                          row.subRows as T[],
                          sortState.column,
                        );
                      } else {
                        sortedRows = null;
                      }

                      return (
                        <>
                          <tr className="expandable-row">
                            <td
                              colSpan={columns.length +
                                (selectable ? 1 : 0) +
                                ((headerActions || rowActions) ? 1 : 0)}
                              className={cn({
                                ellipsis: column.ellipsis,
                                expanded: isExpanded,
                              })}
                              key={column.key ?? column.header ?? index}
                              style={{
                                /// @ts-expect-error css property
                                "--align": column.align ??
                                  (column.numeral ? "right" : undefined),
                                width: column.fixedWidth,
                              }}
                              onClick={() => toggleExpandRow(columns, row)}
                            >
                              <span className="expandable-row-content">
                                <span>{value}</span>
                                <span
                                  className={cn("collapse-arrow", {
                                    expanded: isExpanded,
                                  })}
                                >
                                  <Icons.RightInline />
                                </span>
                              </span>
                            </td>
                          </tr>
                          {(sortedRows)
                            ? sortedRows.map((row, index) => {
                              const selected = selectedRows.findIndex((mRow) =>
                                mRow === row
                              ) >= 0;
                              return (
                                <TableRow
                                  key={getKey(keyColumn, row) ?? index}
                                  columns={columns}
                                  row={row}
                                  canExpand={false}
                                  selectDisabled={row.disableSelection}
                                  selectable={selectable}
                                  selected={selected}
                                  onToggleSelect={() =>
                                    toggleSelect(row)}
                                  trClassName="expanded-row"
                                  rowActions={rowActions}
                                  headerActions={headerActions}
                                />
                              );
                            })
                            : null}
                        </>
                      );
                    } else {
                      console.log("key", getKey(keyColumn, row) ?? index)
                      return (
                        <TableRow
                          key={getKey(keyColumn, row) ?? index}
                          columns={columns}
                          row={row}
                          canExpand={false}
                          selectDisabled={row.disableSelection}
                          selectable={selectable}
                          selected={selected}
                          onToggleSelect={() => toggleSelect(row)}
                          rowActions={rowActions}
                          headerActions={headerActions}
                        />
                      );
                    }
                  })
                  : placeholder
                  ? new Array(defaultRows).fill("").map((_, index) => {
                    return <tr key={index} className="placeholder-row" />;
                  })
                  : null}
              </tbody>
            )
            : null}
        </table>
        {((!rows || filteredRows?.length === 0) && !placeholder)
          ? (
            <div className="empty">
              {typeof empty !== "boolean" ? <div>{empty}</div> : null}
            </div>
          )
          : null}
      </div>
    </>
  );
};

export default Table;
