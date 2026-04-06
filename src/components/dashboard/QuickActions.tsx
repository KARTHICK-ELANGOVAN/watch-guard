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
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ label, icon: Icon, description }) => (
        <button
          key={label}
          type="button"
          className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-3 py-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-md"
          style={{ boxShadow: "var(--shadow-card)" }}
          onMouseOver={(e) => {
            e.currentTarget.style.boxShadow = "0 8px 24px rgba(14,165,233,0.12)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.boxShadow = "var(--shadow-card)";
          }}
        >
          {/* Hover gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-50/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

          <div className="relative">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition-all duration-200 group-hover:bg-sky-100 group-hover:ring-sky-200">
              <Icon size={18} />
            </div>
            <p className="mt-3 text-[13px] font-semibold text-slate-800">{label}</p>
            {description && (
              <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed">{description}</p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
