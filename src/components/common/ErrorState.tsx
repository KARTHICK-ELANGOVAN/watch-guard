import { AlertTriangle } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message: string;
}

export function ErrorState({
  title = "Something went wrong",
  message,
}: ErrorStateProps) {
  return (
    <div
      className="flex items-start gap-4 rounded-2xl border border-rose-200/80 px-5 py-4"
      style={{ background: "linear-gradient(135deg, #fff5f5 0%, #fff1f1 100%)" }}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100">
        <AlertTriangle size={16} className="text-rose-600" />
      </div>
      <div>
        <p className="text-[13.5px] font-semibold text-rose-800">{title}</p>
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-rose-600">{message}</p>
      </div>
    </div>
  );
}
