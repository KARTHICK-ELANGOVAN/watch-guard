import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  label: string;
  caption: string;
}

interface ProgressStepsProps {
  items: Step[];
  activeStep: number;
}

export function ProgressSteps({ items, activeStep }: ProgressStepsProps) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="flex min-w-[720px] items-center gap-4">
        {items.map((item, index) => {
          const active = item.id === activeStep;
          const complete = item.id < activeStep;
          return (
            <div key={item.id} className="flex flex-1 items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                    active
                      ? "bg-[#d90b0b] text-white"
                      : complete
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-200 text-slate-600",
                  )}
                >
                  {complete ? <Check size={18} /> : item.id}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.caption}</p>
                </div>
              </div>
              {index < items.length - 1 && (
                <div className={cn("h-px flex-1 bg-slate-200", item.id < activeStep && "bg-emerald-500")} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
