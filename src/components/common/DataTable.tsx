import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { ReactNode } from "react";

import { EmptyState } from "@/components/common/EmptyState";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  id: string;
  header: string;
  sortable?: boolean;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Array<DataTableColumn<T>>;
  data: T[];
  rowKey: (row: T) => string;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (key: string) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  sortKey,
  sortDirection,
  onSort,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your filters or search criteria.",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0">
          {/* Head */}
          <thead>
            <tr style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }}>
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={cn(
                    "border-b border-slate-200 px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 first:pl-5 last:pr-5",
                    column.headerClassName,
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => onSort?.(column.id)}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-800"
                    >
                      {column.header}
                      {sortKey === column.id ? (
                        sortDirection === "asc" ? (
                          <ArrowUp size={11} className="text-sky-500" />
                        ) : (
                          <ArrowDown size={11} className="text-sky-500" />
                        )
                      ) : (
                        <ArrowUpDown size={11} className="text-slate-300" />
                      )}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-white divide-y divide-slate-100">
            {data.map((row, rowIdx) => (
              <tr
                key={rowKey(row)}
                className="group transition-colors duration-150 hover:bg-sky-50/40"
                style={rowIdx % 2 === 0 ? {} : { background: "rgba(248,250,252,0.6)" }}
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      "px-4 py-3.5 align-middle text-[12.5px] text-slate-600 first:pl-5 last:pr-5",
                      column.cellClassName,
                    )}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
