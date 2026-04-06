import { ArrowDownUp } from "lucide-react";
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
    <div className="overflow-hidden rounded-3xl border border-slate-200">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0">
          <thead className="sticky top-0 z-10 bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={cn(
                    "border-b border-slate-200 px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-400",
                    column.headerClassName,
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => onSort?.(column.id)}
                      className="inline-flex items-center gap-2"
                    >
                      {column.header}
                      <ArrowDownUp
                        size={14}
                        className={cn(
                          sortKey === column.id && "text-slate-700",
                          sortKey === column.id &&
                            sortDirection === "desc" &&
                            "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {data.map((row) => (
              <tr key={rowKey(row)} className="transition hover:bg-slate-50">
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      "border-b border-slate-100 px-4 py-4 align-top text-sm text-slate-600 last:border-b-0",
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
