import { NavLink } from "react-router-dom";
import {
  CreditCard,
  Home,
  LayoutGrid,
  Receipt,
  ShoppingCart,
  X,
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
  // { label: "Usage Reports", icon: BarChart3, to: routePaths.usageReports },
  // { label: "Support Tickets", icon: Headset, to: routePaths.supportTickets },
  // { label: "Account Settings", icon: Settings, to: routePaths.accountSettings },
];

export function PortalSidebar() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-slate-950/50 transition md:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => dispatch(closeSidebar())}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[220px] flex-col bg-[#1e2d50] text-white transition-transform duration-300 md:static md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-4">
          <div className="flex items-center gap-2">
            {/* <img src={logoUrl} alt="WatchGuard" className="h-6 w-auto" /> */}
            <span className="text-sm font-semibold tracking-tight text-white">
              WatchGuard
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 md:hidden"
            onClick={() => dispatch(closeSidebar())}
          >
            <X size={18} />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={label}
              to={to}
              onClick={() => dispatch(closeSidebar())}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/8 hover:text-white",
                  isActive && "bg-rose-600/20 text-rose-400",
                )
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="m-3 rounded-3xl bg-white/7 p-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
            <CreditCard size={14} />
            Gold Partner
          </div>
          <p className="mt-3 text-sm font-semibold">Account Manager</p>
          <p className="mt-1 text-sm text-slate-300">Sarah Mitchell</p>
          <button type="button" className="mt-3 text-sm text-sky-300">
            Contact
          </button>
        </div>
      </aside>
    </>
  );
}
