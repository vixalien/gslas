import cn from "classnames";
import type { TdHTMLAttributes } from "react";
import { useEffect, useMemo, useState } from "react";
import Badge from "~/components/atoms/badge";
import Checkbox from "~/components/atoms/checkbox";
import Container from "~/components/atoms/container";
import Icons, { Icon } from "~/components/atoms/icons";
import Popover from "~/components/molecules/popover";
import type { ArrowProps } from "../menu";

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
  format?: (value: any) => any;
}

export interface Row extends Record<string, any> {
  disableSelection?: boolean;
  subRows?: (Record<string, any> & { disableSelection?: boolean })[];
}

export type HeaderActions = (
  rows: Row[],
  allRows: Row[],
  arrowProps: ArrowProps,
) => any;
export type RowActions = (row: Row, arrowProps: ArrowProps) => any;

export type FilterFunction = (rows: Row[]) => Row[];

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
  headerActions?: HeaderActions;
  rowActions?: RowActions;
  filters?: FilterFunction[];
  children?: any;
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
  headerActions?: TableProps["headerActions"];
  rowActions?: TableProps["rowActions"];
}

const TableRow = (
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
        let value = getValue(column, row);
        value = column.format ? column.format(value) : value;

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

type MenuPopoverProps = {
  header: true;
  actions:
    | ((rows: Row[], allRows: Row[], arrowProps: ArrowProps) => any)
    | undefined;
  data: Row[];
  rows: Row[];
} | {
  header: false;
  actions: ((row: Row, arrowProps: ArrowProps) => any) | undefined;
  data: Row;
};

const MenuPopover = (props: MenuPopoverProps) => {
  const [arrowProps, setArrowProps] = useState<ArrowProps>({});

  const data = useMemo(
    () => {
      if (!props.actions) return;
      return props.header
        ? props.actions(props.data, props.rows, arrowProps)
        : props.actions(props.data, arrowProps);
    },
    [arrowProps, props],
  );

  if (!props.actions || !data) return <></>;

  return (
    <Popover
      onOpen={(e) => {
        console.log("got arrow props", e);
        setArrowProps(e);
      }}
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
    headerActions,
    rowActions,
    filters = [],
    children,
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
    onSelectionChange?.(newRows);
  };

  const toggleSelectAll = () => {
    let toSelectAll = false;
    if (allSelected === "indeterminate" || allSelected === false) {
      toSelectAll = true;
    }
    const allRows = sortedRows?.map((row) => row.subRows ? row.subRows : row)
      .flat() as Row[] ?? [];
    setSelectedRows(toSelectAll ? allRows : []);
    setAllSelected(toSelectAll);
    onSelectionChange?.(toSelectAll ? allRows : []);
  };

  const [allSelected, setAllSelected] = useState<"indeterminate" | boolean>(
    false,
  );

  const [filteredRows, setFilteredRows] = useState(sortedRows);

  useEffect(() => {
    console.log(
      "filtered",
      filters,
      filters.reduce((rows, filter) => filter(rows), sortedRows ?? []),
    );
    setFilteredRows(
      filters.reduce((rows, filter) => filter(rows), sortedRows ?? []),
    );
  }, [sortedRows, filters]);

  return (
    <>
      {children ?? null}
      <div
        className="table"
        style={{
          /// @ts-expect-error css property
          "--rows": rows ? rows?.length : defaultRows,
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
                              colSpan={columns.length +
                                (selectable ? 1 : 0) +
                                ((headerActions || rowActions) ? 1 : 0)}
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
                              const selected = selectedRows.findIndex((mRow) =>
                                mRow === row
                              ) >= 0;
                              return (
                                <TableRow
                                  key={index + 1}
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
                      return (
                        <TableRow
                          key={index}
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
