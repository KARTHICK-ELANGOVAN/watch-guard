import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface ActionTileProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  active?: boolean;
  onClick?: () => void;
}

export function ActionTile({
  title,
  description,
  icon: Icon,
  iconClassName,
  active = false,
  onClick,
}: ActionTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-[22px] border bg-white p-5 text-left transition-all duration-250 hover:-translate-y-1",
        active
          ? "border-rose-300 bg-gradient-to-br from-rose-50/60 to-white ring-1 ring-rose-200"
          : "border-slate-200/80 hover:border-slate-300 hover:shadow-md",
      )}
      style={{ boxShadow: active ? "0 8px 24px rgba(217,11,11,0.12)" : "var(--shadow-card)" }}
    >
      {/* Active glow wash */}
      {active && (
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent pointer-events-none" />
      )}

      <div className="relative">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", iconClassName)}>
          <Icon size={20} />
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">{title}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{description}</p>
          </div>
          <ChevronRight
            size={15}
            className={cn(
              "mt-0.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5",
              active ? "text-rose-400" : "text-slate-300",
            )}
          />
        </div>
      </div>

      {/* Active bottom accent */}
      {active && (
        <div
          className="absolute inset-x-0 bottom-0 h-0.5"
          style={{ background: "linear-gradient(90deg, #d90b0b, #ff5c3a)" }}
        />
      )}
    </button>
  );
}
