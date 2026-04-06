import { cn } from "@/lib/utils";

interface ToggleProps {
  checked: boolean;
}

export function Toggle({ checked }: ToggleProps) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[22px] w-9 shrink-0 rounded-full transition-all duration-300",
        checked
          ? "bg-emerald-500 shadow-[0_2px_8px_rgba(16,185,129,0.4)]"
          : "bg-slate-200",
      )}
    >
      <span
        className={cn(
          "absolute top-[3px] h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300",
          checked ? "left-[17px]" : "left-[3px]",
        )}
      />
    </span>
  );
}
