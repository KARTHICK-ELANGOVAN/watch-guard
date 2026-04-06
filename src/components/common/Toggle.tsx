import { cn } from "@/lib/utils";

interface ToggleProps {
  checked: boolean;
}

export function Toggle({ checked }: ToggleProps) {
  return (
    <span
      className={cn(
        "relative inline-flex h-7 w-12 rounded-full transition",
        checked ? "bg-emerald-500" : "bg-slate-200",
      )}
    >
      <span
        className={cn(
          "absolute top-1 h-5 w-5 rounded-full bg-white transition",
          checked ? "right-1" : "left-1",
        )}
      />
    </span>
  );
}
