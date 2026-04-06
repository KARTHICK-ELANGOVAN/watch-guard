import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const showEllipsis = totalPages > 6;
  const visiblePages = showEllipsis
    ? pages.filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
    : pages;

  return (
    <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[12px] font-medium text-slate-500">
        Page <span className="font-semibold text-slate-700">{page}</span> of{" "}
        <span className="font-semibold text-slate-700">{totalPages}</span>
      </p>

      <div className="flex items-center gap-1.5">
        {/* Prev */}
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={14} />
        </button>

        {/* Page numbers */}
        <div className="hidden sm:flex items-center gap-1">
          {visiblePages.map((p, idx) => {
            const prevPage = visiblePages[idx - 1];
            const showDots = showEllipsis && prevPage !== undefined && p - prevPage > 1;
            return (
              <span key={p} className="flex items-center gap-1">
                {showDots && (
                  <span className="px-1 text-[12px] text-slate-400">···</span>
                )}
                <button
                  type="button"
                  onClick={() => onPageChange(p)}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border text-[12px] font-semibold transition-all duration-200"
                  style={
                    p === page
                      ? {
                          background: "linear-gradient(135deg, #d90b0b 0%, #c00909 100%)",
                          borderColor: "transparent",
                          color: "white",
                          boxShadow: "0 4px 12px rgba(217,11,11,0.35)",
                        }
                      : {
                          background: "white",
                          borderColor: "#e2e8f0",
                          color: "#475569",
                        }
                  }
                >
                  {p}
                </button>
              </span>
            );
          })}
        </div>

        {/* Next */}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
