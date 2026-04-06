import { useEffect, useRef, useState } from "react";
import { Bell, Menu, Settings, LogOut, User, ChevronDown } from "lucide-react";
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

export function PortalTopbar({ companyName, partnerTier }: PortalTopbarProps) {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { actions } = usePageHeaderState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const meta = resolvePageMeta(location.pathname);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
      if (!notifRef.current?.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(() => {
    document.title = `${meta.title} | WatchGuard Portal`;
  }, [meta.title]);

  return (
    <header
      className="sticky top-0 z-20 px-4 py-3 md:px-6"
      style={{
        background: "rgba(247,249,252,0.96)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(226,232,240,0.8)",
        boxShadow: "0 1px 0 rgba(15,23,42,0.04)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4">

        {/* ── Left: Hamburger + Page title ─── */}
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 rounded-xl text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 md:hidden"
            onClick={() => dispatch(toggleSidebar())}
            aria-label="Toggle menu"
          >
            <Menu size={19} />
          </Button>

          <div className="min-w-0">
            <h1 className="truncate text-[1.45rem] font-bold tracking-tight text-slate-900 leading-tight">
              {meta.title}
            </h1>
            {meta.breadcrumb && (
              <p className="text-[11px] font-medium text-slate-400 tracking-wide mt-0.5">
                {meta.breadcrumb}
              </p>
            )}
          </div>
        </div>

        {/* ── Right: Actions + Notification + Profile ─── */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Page-level actions */}
          {actions && (
            <div className="hidden sm:flex items-center gap-2 mr-1">
              {actions}
            </div>
          )}

          {/* Notification bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((c) => !c)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-800"
            >
              <Bell size={17} />
              {/* Pulsing badge */}
              <span className="absolute right-2 top-2 flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"
                  style={{ animation: "ping 1.5s cubic-bezier(0,0,0.2,1) infinite" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
              </span>
            </button>

            {/* Notification dropdown */}
            {notifOpen && (
              <div
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_22px_42px_-28px_rgba(15,23,42,0.25)]"
                style={{ animation: "slide-up 200ms ease-out" }}
              >
                <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  Notifications
                </p>
                {[
                  { title: "Renewal due in 7 days", sub: "Acme IT Solutions — AuthPoint MFA", time: "2h ago", color: "bg-amber-500" },
                  { title: "Invoice INV-2025-008 paid", sub: "Financial Services Group", time: "1d ago", color: "bg-emerald-500" },
                  { title: "3 licenses near capacity", sub: "TechCorp Industries", time: "2d ago", color: "bg-sky-500" },
                ].map((n) => (
                  <button
                    key={n.title}
                    type="button"
                    className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.color}`} />
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-slate-900 leading-tight">{n.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{n.sub}</p>
                    </div>
                    <p className="ml-auto shrink-0 text-[10px] text-slate-400">{n.time}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <button
            type="button"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-800"
          >
            <Settings size={17} />
          </button>

          {/* Vertical divider */}
          <div className="hidden sm:block h-6 w-px bg-slate-200 mx-1" />

          {/* Profile dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((c) => !c)}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-2.5 py-1.5 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
            >
              {/* Avatar */}
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ background: "linear-gradient(135deg, #0ea5e9 0%, #d90b0b 100%)" }}
              >
                {companyName.charAt(0)}
              </div>

              {/* Name + tier — hidden on very small screens */}
              <div className="hidden sm:block text-left">
                <p className="text-[12px] font-semibold text-slate-900 leading-none">{companyName}</p>
                <p className="text-[10px] text-amber-600 mt-0.5 font-medium">{partnerTier}</p>
              </div>

              <ChevronDown
                size={13}
                className="text-slate-400 transition-transform duration-200"
                style={{ transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>

            {/* Dropdown menu */}
            {menuOpen && (
              <div
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_22px_42px_-28px_rgba(15,23,42,0.25)]"
                style={{ animation: "slide-up 200ms ease-out" }}
              >
                {/* Profile header */}
                <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
                  <p className="text-[12px] font-semibold text-slate-900">{companyName}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">admin@{companyName.toLowerCase().replace(/\s+/g, "")}.com</p>
                </div>

                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-slate-600 transition hover:bg-slate-50"
                >
                  <User size={14} className="text-slate-400" />
                  Profile
                </button>

                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); dispatch(closeSidebar()); }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings size={14} className="text-slate-400" />
                  Settings
                </button>

                <div className="my-1 border-t border-slate-100" />

                <button
                  type="button"
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile actions row */}
      {actions && (
        <div className="sm:hidden mt-3 flex flex-wrap items-center gap-2 mx-auto max-w-[1200px]">
          {actions}
        </div>
      )}
    </header>
  );
}
