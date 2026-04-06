export function LoadingState() {
  return (
    <div className="space-y-4">
      {/* Stat card skeletons */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-4"
            style={{
              animationDelay: `${index * 80}ms`,
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Top accent shimmer */}
            <div className="absolute inset-x-0 top-0 h-0.5 animate-pulse bg-slate-200" />
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="h-2.5 w-16 animate-pulse rounded-full bg-slate-200" style={{ animationDelay: `${index * 80}ms` }} />
                <div className="h-7 w-20 animate-pulse rounded-lg bg-slate-200" style={{ animationDelay: `${index * 80 + 60}ms` }} />
                <div className="h-2 w-24 animate-pulse rounded-full bg-slate-100" style={{ animationDelay: `${index * 80 + 120}ms` }} />
              </div>
              <div className="h-11 w-11 animate-pulse rounded-2xl bg-slate-200" style={{ animationDelay: `${index * 80 + 40}ms` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Content skeleton */}
      <div className="rounded-[22px] border border-slate-200/80 bg-white p-5" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="mb-4 h-4 w-40 animate-pulse rounded-full bg-slate-200" />
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="h-3.5 flex-1 animate-pulse rounded-full bg-slate-100" style={{ animationDelay: `${i * 50}ms` }} />
              <div className="h-3.5 flex-[0.7] animate-pulse rounded-full bg-slate-100" style={{ animationDelay: `${i * 50 + 30}ms` }} />
              <div className="h-3.5 flex-[0.5] animate-pulse rounded-full bg-slate-100" style={{ animationDelay: `${i * 50 + 60}ms` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
