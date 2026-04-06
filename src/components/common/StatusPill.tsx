import { cn } from "@/lib/utils";

type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

const toneClasses: Record<StatusTone, { pill: string; dot: string }> = {
  success: { pill: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80", dot: "bg-emerald-500" },
  warning: { pill: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80",   dot: "bg-amber-500"  },
  danger:  { pill: "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80",       dot: "bg-rose-500"   },
  info:    { pill: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/80",           dot: "bg-sky-500"    },
  neutral: { pill: "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80",   dot: "bg-slate-400"  },
};

interface StatusPillProps {
  label: string;
  tone?: StatusTone;
  className?: string;
}

export function StatusPill({ label, tone = "neutral", className }: StatusPillProps) {
  const { pill, dot } = toneClasses[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[11px] font-semibold",
        pill,
        className,
      )}
    >
      <span className={cn("h-[5px] w-[5px] shrink-0 rounded-full", dot)} />
      {label}
    </span>
  );
}
