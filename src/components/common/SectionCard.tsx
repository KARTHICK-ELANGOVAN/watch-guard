import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}

export function SectionCard({
  title,
  subtitle,
  action,
  className,
  contentClassName,
  children,
}: SectionCardProps) {
  return (
    <section
      className={cn(
        "rounded-[22px] border border-slate-200 bg-white shadow-[0_12px_32px_-28px_rgba(15,23,42,0.35)]",
        className,
      )}
    >
      {(title || subtitle || action) && (
        <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            {title && (
              <h2 className="text-[1.05rem] font-semibold text-slate-900">{title}</h2>
            )}
            {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn("px-4 py-4", contentClassName)}>{children}</div>
    </section>
  );
}
