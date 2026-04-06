import { SearchX } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
        <SearchX size={22} className="text-slate-400" />
      </div>
      <h3 className="text-[15px] font-semibold text-slate-800">{title}</h3>
      <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-slate-500">{description}</p>
    </div>
  );
}
