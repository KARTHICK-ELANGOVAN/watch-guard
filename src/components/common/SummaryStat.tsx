import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const toneClasses = {
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  violet: "bg-violet-500",
  rose: "bg-rose-500",
  amber: "bg-amber-500",
};

interface SummaryStatProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  tone: keyof typeof toneClasses;
}

export function SummaryStat({
  title,
  value,
  subtitle,
  icon: Icon,
  tone,
}: SummaryStatProps) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_12px_32px_-28px_rgba(15,23,42,0.35)] transition-transform duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-[2rem] font-semibold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-2xl text-white",
            toneClasses[tone],
          )}
        >
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}
