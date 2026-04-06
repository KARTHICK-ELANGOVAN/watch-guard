import type { ReactNode } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  actions,
  children,
  className,
}: FilterBarProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3 xl:flex-row xl:items-center">
        {/* Search input */}
        <label className="relative flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-[13px] text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white"
            style={{ boxShadow: "none" }}
            onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 0 3px rgba(14,165,233,0.10)"; }}
            onBlur={(e)  => { e.currentTarget.style.boxShadow = "none"; }}
          />
        </label>

        {/* Filter selects */}
        {children && (
          <div className="flex flex-wrap items-center gap-2.5">
            <SlidersHorizontal size={14} className="shrink-0 text-slate-400" />
            <div className="flex flex-wrap gap-2">{children}</div>
          </div>
        )}
      </div>

      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
