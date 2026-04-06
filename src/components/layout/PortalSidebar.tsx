import { NavLink } from "react-router-dom";
import {
  CreditCard,
  Home,
  LayoutGrid,
  Receipt,
  ShoppingCart,
  X,
  Shield,
  ChevronRight,
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { closeSidebar } from "@/features/ui/uiSlice";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import { cn } from "@/lib/utils";
import { routePaths } from "@/routes/paths";

const navItems = [
  { label: "Dashboard", icon: Home, to: routePaths.dashboard },
  { label: "New Purchase", icon: ShoppingCart, to: routePaths.purchase },
  { label: "Renewals", icon: LayoutGrid, to: routePaths.renewals },
  { label: "Invoices & Billing", icon: Receipt, to: routePaths.billing },
];

export function PortalSidebar() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-30 backdrop-blur-sm bg-slate-950/60 transition-all duration-300 md:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => dispatch(closeSidebar())}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[236px] flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{
          background: "var(--gradient-sidebar)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "4px 0 24px rgba(15,23,42,0.12)",
        }}
      >
        {/* ── Header ────────────────────────── */}
        <div
          className="flex items-center justify-between px-5 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
              style={{ background: "var(--gradient-brand)" }}
            >
              <Shield size={17} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold tracking-tight text-white leading-none">
                WatchGuard
              </p>
              <p className="mt-0.5 text-[10px] font-medium tracking-widest text-slate-500 uppercase">
                Partner Portal
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-xl text-slate-400 hover:bg-white/8 hover:text-white md:hidden"
            onClick={() => dispatch(closeSidebar())}
          >
            <X size={16} />
          </Button>
        </div>

        {/* ── Nav ────────────────────────────── */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          

          {navItems.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={label}
              to={to}
              onClick={() => dispatch(closeSidebar())}
              className={({ isActive }) =>
                cn(
                  "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-medium text-slate-400 transition-all duration-200 hover:bg-white/6 hover:text-white",
                  isActive && "bg-rose-600/15 text-white",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active left indicator */}
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full"
                      style={{ background: "var(--gradient-brand)" }}
                    />
                  )}

                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
                      isActive
                        ? "bg-rose-600/20 text-rose-400"
                        : "bg-white/5 text-slate-500 group-hover:bg-white/10 group-hover:text-slate-300",
                    )}
                  >
                    <Icon size={14} />
                  </span>

                  <span className="flex-1">{label}</span>

                  {isActive && (
                    <ChevronRight size={13} className="text-rose-500/60" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ── Account Manager Card ─────────── */}
        <div className="m-3">
          <div
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Partner tier badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300 ring-1 ring-amber-500/20">
              <CreditCard size={11} />
              Gold Partner
            </div>

            {/* Manager info */}
            <div className="mt-3 flex items-center gap-2.5">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ background: "var(--gradient-sky)" }}
              >
                S
              </div>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold text-white">Sarah Mitchell</p>
                <p className="text-[11px] text-slate-500">Account Manager</p>
              </div>
            </div>

            {/* Contact button */}
            <button
              type="button"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-[12px] font-semibold text-sky-400 transition-all duration-200 hover:bg-sky-500/10 hover:text-sky-300"
            >
              <Headphones size={13} />
              Contact Support
            </button>
          </div>

          {/* Version tag */}
          <p className="mt-2 text-center text-[10px] text-slate-700">
            Portal v2.4.1 · 2025
          </p>
        </div>
      </aside>
    </>
  );
}
