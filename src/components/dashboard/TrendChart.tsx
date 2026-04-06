import type { TrendPoint } from "@/data/dashboard";
import { cn } from "@/lib/utils";

interface TrendChartProps {
  title: string;
  subtitle: string;
  points: TrendPoint[];
  tone?: "sky" | "emerald";
}

export function TrendChart({
  title,
  subtitle,
  points,
  tone = "sky",
}: TrendChartProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)]">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      <div className="mt-6 flex h-56 items-end justify-between gap-3">
        {points.map((point) => (
          <div key={point.label} className="flex flex-1 flex-col items-center gap-3">
            <div className="flex h-full w-full items-end rounded-full bg-slate-100 p-1">
              <div
                className={cn(
                  "w-full rounded-full",
                  point.value >= 80
                    ? tone === "sky"
                      ? "h-[84%] bg-sky-500"
                      : "h-[84%] bg-emerald-500"
                    : point.value >= 70
                      ? tone === "sky"
                        ? "h-[74%] bg-sky-500"
                        : "h-[74%] bg-emerald-500"
                      : point.value >= 60
                        ? tone === "sky"
                          ? "h-[64%] bg-sky-500"
                          : "h-[64%] bg-emerald-500"
                        : point.value >= 50
                          ? tone === "sky"
                            ? "h-[54%] bg-sky-500"
                            : "h-[54%] bg-emerald-500"
                          : point.value >= 40
                            ? tone === "sky"
                              ? "h-[44%] bg-sky-500"
                              : "h-[44%] bg-emerald-500"
                            : "h-[34%] bg-sky-500",
                )}
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700">{point.value}</p>
              <p className="text-xs text-slate-400">{point.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
