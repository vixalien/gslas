import cn from "classnames";
import { HTMLAttributes, TdHTMLAttributes, useState } from "react";
import Checkbox from "~/components/atoms/checkbox";
import Container from "~/components/atoms/container";
import Icons from "~/components/atoms/icons";

type SortFunction = (a: Row, b: Row, sort: "asc" | "desc") => number;

export interface Column {
  accessor?: string;
  key?: string;
  header?: string;
  numeral?: boolean;
  align?: "center" | "left" | "right";
  columnClassName?: string;
  fixedWidth?: number;
  getValue?: (row: any) => any;
  sort?: boolean | SortFunction;
  ellipsis?: boolean;
  expandable?: boolean;
}

export interface Row extends Record<string, any> {
  disableSelection?: boolean;
  subRows?: (Record<string, any> & { disableSelection?: boolean })[];
}

export interface TableProps {
  caption?: string;
  columns: Column[];
  rows?: Row[];
  placeholder?: boolean;
  empty?: any;
  fixed?: boolean;
  sortable?: boolean;
  defaultRows?: number;
  header?: boolean;
  overflow?: boolean | number;
  selectable?: boolean;
  onSelectionChange?: (rows: Row[]) => void;
}

const getValue = (column: Column, row: Row) => {
  return column.getValue
    ? column.getValue(row)
    : column.accessor
    ? row[column.accessor]
    : null;
};

interface RowProps extends TdHTMLAttributes<HTMLTableCellElement> {
  canExpand?: boolean;
  columns: Column[];
  row: Row;
  trClassName?: string;
  selectable?: boolean;
  selected?: boolean;
  selectDisabled?: boolean;
  onToggleSelect?: () => void;
}

const Row = (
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
    ...props
  }: RowProps,
) => {
  return (
    <tr
      className={cn(trClassName, {
        "expandable-row": canExpand,
      })}
    >
      {selectable
        ? (
          <td className="box-cell">
            <Container align="center">
              {!selectDisabled
                ? <Checkbox checked={selected} onChange={onToggleSelect} />
                : null}
            </Container>
          </td>
        )
        : null}
      {columns.map((column, index) => {
        const value = getValue(column, row);
        return (
          <>
            <td
              className={cn(className, column.columnClassName, {
                ellipsis: column.ellipsis,
              })}
              key={column.key ? column.key : index}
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
    </tr>
  );
};

const getSortedRows = (
  sort: "asc" | "desc" | null,
  rows: Row[],
  column: Column | null,
) => {
  if (!column) return rows;

  const sortFn = (aRow: Row, bRow: Row) => {
    const a = getValue(column, aRow), b = getValue(column, bRow);
    if (!a || !b) return 0;
    let ret = a > b ? 1 : -1;
    if (sort === "desc") ret = -ret;
    return ret;
  };

  return sort === null ? rows : structuredClone(rows).sort(
    typeof column.sort === "function"
      ? (a, b) => (column.sort as SortFunction)(a, b, sort!)
      : sortFn,
  );
};

const Table = (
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
  }: TableProps,
) => {
  const [sortedRows, setSortedRows] = useState(rows);
  const [sortState, setSortState] = useState<{
    column: Column | null;
    sort: "asc" | "desc" | null;
  }>({
    column: null,
    sort: null,
  });

  const sort = (column: Column) => {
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
    columns: Column[],
    row: Row,
  ): [false] | [
    true,
    {
      expandedIndex: number;
      expandedRow: { prop: string | undefined; value: any };
      index: number;
      column: Column;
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

  const toggleExpandRow = (columns: Column[], row: Row) => {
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

  const [selectedRows, setSelectedRows] = useState<Row[]>([]);

  const toggleSelect = (row: Row) => {
    const isSelected =
      selectedRows.findIndex((matchedRow) => matchedRow === row) >= 0;
    let newRows: Row[] = [...selectedRows];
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
  };

  const toggleSelectAll = () => {
    let toSelectAll = false;
    if (allSelected === "indeterminate" || allSelected === false) {
      toSelectAll = true;
    }
    setSelectedRows(toSelectAll ? sortedRows ?? [] : []);
    setAllSelected(toSelectAll);
  };

  const [allSelected, setAllSelected] = useState<"indeterminate" | boolean>(
    false,
  );

  return (
    <div
      className="table"
      style={{
        /// @ts-expect-error css property
        "--rows": defaultRows,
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
                      <Container align="center">
                        <Checkbox
                          checked={allSelected}
                          onChange={toggleSelectAll}
                        />
                      </Container>
                    </th>
                  )
                  : null}
                {columns.map((column) => {
                  const canSort = sortable === true && column.sort !== false;
                  const align = column.align ??
                    (column.numeral ? "right" : undefined);
                  return (
                    <th
                      key={column.key ?? column.header}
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
              </tr>
            </thead>
          )
          : null}
        {(sortedRows || (defaultRows && (placeholder || empty)))
          ? (
            <tbody>
              {sortedRows
                ? sortedRows.map((row, index) => {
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
                    let sortedRows: Row[] | null;
                    if (isExpanded && row.subRows && row.subRows.length > 0) {
                      sortedRows = getSortedRows(
                        sortState.sort,
                        row.subRows,
                        sortState.column,
                      );
                    } else {
                      sortedRows = null;
                    }

                    return (
                      <>
                        <tr className="expandable-row">
                          <td
                            colSpan={columns.length + (selectable ? 1 : 0)}
                            className={cn(column.columnClassName, {
                              ellipsis: column.ellipsis,
                              expanded: isExpanded,
                            })}
                            key={column.key ? column.key : index}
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
                            return (
                              <Row
                                key={index + 1}
                                columns={columns}
                                row={row}
                                canExpand={false}
                                selectDisabled={row.disableSelection}
                                selectable={selectable}
                                selected={selected}
                                onToggleSelect={() => toggleSelect(row)}
                                trClassName="expanded-row"
                              />
                            );
                          })
                          : null}
                      </>
                    );
                  } else {
                    return (
                      <Row
                        key={index}
                        columns={columns}
                        row={row}
                        canExpand={false}
                        selectDisabled={row.disableSelection}
                        selectable={selectable}
                        selected={selected}
                        onToggleSelect={() => toggleSelect(row)}
                      />
                    );
                  }
                })
                : placeholder
                ? new Array(defaultRows).fill("").map(() => {
                  return <tr className="placeholder-row" />;
                })
                : null}
            </tbody>
          )
          : null}
      </table>
      {(!rows && !placeholder)
        ? (
          <div className="empty">
            {typeof empty !== "boolean" ? <div>{empty}</div> : null}
          </div>
        )
        : null}
    </div>
  );
};

export default Table;
