import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const toneConfig = {
  emerald: {
    bg: "bg-emerald-500",
    gradient: "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
    glow: "rgba(16,185,129,0.28)",
    bar: "bg-emerald-500",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    border: "rgba(16,185,129,0.15)",
  },
  sky: {
    bg: "bg-sky-500",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)",
    glow: "rgba(14,165,233,0.28)",
    bar: "bg-sky-500",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
    border: "rgba(14,165,233,0.15)",
  },
  violet: {
    bg: "bg-violet-500",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)",
    glow: "rgba(139,92,246,0.28)",
    bar: "bg-violet-500",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    border: "rgba(139,92,246,0.15)",
  },
  rose: {
    bg: "bg-rose-500",
    gradient: "linear-gradient(135deg, #d90b0b 0%, #f43f5e 100%)",
    glow: "rgba(217,11,11,0.28)",
    bar: "bg-rose-500",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    border: "rgba(217,11,11,0.15)",
  },
  amber: {
    bg: "bg-amber-500",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)",
    glow: "rgba(245,158,11,0.28)",
    bar: "bg-amber-500",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    border: "rgba(245,158,11,0.15)",
  },
};

interface SummaryStatProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  tone: keyof typeof toneConfig;
}

export function SummaryStat({ title, value, subtitle, icon: Icon, tone }: SummaryStatProps) {
  const config = toneConfig[tone];

  return (
    <div
      className="relative overflow-hidden rounded-[22px] border bg-white"
      style={{
        borderColor: config.border,
        boxShadow: "0 10px 26px -22px rgba(15,23,42,0.16)",
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-0.5"
        style={{ background: config.gradient }}
      />

      <div className="relative p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {title}
            </p>
          </div>

          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white"
            style={{
              background: config.gradient,
              boxShadow: `0 8px 18px -10px ${config.glow}`,
            }}
          >
            <Icon size={19} />
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[2.15rem] font-bold leading-none tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3">
          <p
            className={cn(
              "text-[12px] font-medium leading-5 text-slate-500",
              config.badgeText,
            )}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
