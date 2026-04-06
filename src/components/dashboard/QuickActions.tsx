import type { LucideIcon } from "lucide-react";

interface QuickAction {
  label: string;
  icon: LucideIcon;
  description?: string;
}

interface QuickActionsProps {
  items: QuickAction[];
}

export function QuickActions({ items }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map(({ label, icon: Icon, description }) => (
        <button
          key={label}
          type="button"
          className="rounded-2xl border border-sky-200 px-4 py-5 text-center transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50"
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Icon size={18} />
          </div>
          <p className="mt-3 text-sm font-semibold text-slate-800">{label}</p>
          {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
        </button>
      ))}
    </div>
  );
}
