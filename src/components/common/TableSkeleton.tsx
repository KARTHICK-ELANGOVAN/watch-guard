interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export function TableSkeleton({ rows = 5, columns = 6 }: TableSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80">
      {/* Fake header */}
      <div className="flex gap-4 border-b border-slate-200 px-5 py-3" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }}>
        {Array.from({ length: columns }).map((_, i) => (
          <div
            key={i}
            className="h-3 animate-pulse rounded-full bg-slate-200"
            style={{ flex: i === 0 ? "1.5" : "1" }}
          />
        ))}
      </div>

      {/* Fake rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex gap-4 border-b border-slate-100 px-5 py-4 last:border-none"
          style={rowIndex % 2 !== 0 ? { background: "rgba(248,250,252,0.6)" } : { background: "white" }}
        >
          {/* Leading avatar */}
          <div className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-slate-200" style={{ animationDelay: `${rowIndex * 60}ms` }} />

          {Array.from({ length: columns - 1 }).map((__, cellIndex) => (
            <div
              key={cellIndex}
              className="h-4 animate-pulse rounded-full"
              style={{
                flex: cellIndex === 0 ? "2" : "1",
                background: cellIndex % 3 === 0 ? "#e2e8f0" : "#f1f5f9",
                animationDelay: `${(rowIndex * columns + cellIndex) * 40}ms`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
