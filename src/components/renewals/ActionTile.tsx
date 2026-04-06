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
        "rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:border-slate-300",
        active && "border-rose-400 bg-rose-50/30 ring-1 ring-rose-200",
      )}
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconClassName}`}>
        <Icon size={22} />
      </div>
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-900">
        {title}
      </h3>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </button>
  );
}
