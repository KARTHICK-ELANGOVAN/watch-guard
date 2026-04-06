import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  breadcrumb: string;
  action?: ReactNode;
}

export function PageHeader({ title, breadcrumb, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-[1.9rem] font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{breadcrumb}</p>
      </div>
      {action}
    </div>
  );
}
