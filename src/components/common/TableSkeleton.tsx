interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export function TableSkeleton({
  rows = 5,
  columns = 6,
}: TableSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="grid grid-cols-1 gap-0">
        {Array.from({ length: rows + 1 }).map((_, rowIndex) => (
          <div key={rowIndex} className="flex gap-4 border-b border-slate-100 px-4 py-4 last:border-none">
            {Array.from({ length: columns }).map((__, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 flex-1 animate-pulse rounded-full bg-slate-200"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
