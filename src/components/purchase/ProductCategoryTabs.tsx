import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface ProductCategoryTab {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface ProductCategoryTabsProps {
  items: ProductCategoryTab[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function ProductCategoryTabs({
  items,
  activeId,
  onSelect,
}: ProductCategoryTabsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map(({ id, label, icon: Icon }) => {
        const active = id === activeId;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={cn(
              "rounded-3xl border bg-white p-6 text-left shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5",
              active
                ? "border-rose-400 ring-2 ring-rose-100"
                : "border-slate-200 hover:border-slate-300",
            )}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl",
                active ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-600",
              )}
            >
              <Icon size={22} />
            </div>
            <p className="mt-5 text-lg font-semibold text-slate-900">{label}</p>
          </button>
        );
      })}
    </div>
  );
}
