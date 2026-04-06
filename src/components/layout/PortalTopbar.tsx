import { useEffect, useRef, useState } from "react";
import { Bell, Menu, Settings } from "lucide-react";
import { useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { closeSidebar, toggleSidebar } from "@/features/ui/uiSlice";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { usePageHeaderState } from "@/hooks/usePageHeader";
import { resolvePageMeta } from "@/routes/paths";

interface PortalTopbarProps {
  companyName: string;
  partnerTier: string;
}

export function PortalTopbar({
  companyName,
  partnerTier,
}: PortalTopbarProps) {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { actions } = usePageHeaderState();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const meta = resolvePageMeta(location.pathname);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(() => {
    document.title = `${meta.title} | WatchGuard Portal`;
  }, [meta.title]);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-3 py-3 backdrop-blur md:px-5">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="mt-1 md:hidden"
            onClick={() => dispatch(toggleSidebar())}
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </Button>
          <div>
            <h1 className="text-[1.75rem] font-semibold tracking-tight text-slate-900">
              {meta.title}
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">{meta.breadcrumb}</p>
          </div>
        </div>

       <div className="flex w-full flex-col gap-3 lg:w-auto lg:items-end">
  
  {/* Top row: icons + profile */}
  <div className="flex w-full items-center justify-between lg:justify-end gap-2 sm:gap-4 flex-wrap">
    
    <div className="flex items-center gap-2 sm:gap-4">
      <button
        type="button"
        className="relative cursor-pointer rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      >
        <Bell size={18} />
        <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
      </button>

      <button
        type="button"
        className="cursor-pointer rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      >
        <Settings size={18} />
      </button>
    </div>

    {/* Profile dropdown */}
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setMenuOpen((current) => !current)}
        className="flex items-center gap-2 sm:gap-3 rounded-2xl border border-slate-200 px-2 sm:px-3 py-2 transition hover:border-slate-300 hover:bg-slate-50"
      >
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-slate-900">{companyName}</p>
          <p className="text-xs text-amber-600">{partnerTier}</p>
        </div>

        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-rose-500 text-sm font-semibold text-white">
          A
        </div>
      </button>

      {menuOpen && (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              dispatch(closeSidebar());
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-600 transition hover:bg-slate-50"
          >
            <Settings size={16} />
            Settings
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-rose-600 transition hover:bg-rose-50"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  </div>

  {/* Actions section */}
  {actions && (
    <div className="flex w-full flex-wrap items-center gap-2 sm:gap-3 lg:justify-end">
      {actions}
    </div>
  )}
</div>
      </div>
    </header>
  );
}
