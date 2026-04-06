import { Outlet } from "react-router-dom";

import { PortalSidebar } from "@/components/layout/PortalSidebar";
import { PortalTopbar } from "@/components/layout/PortalTopbar";
import { currentUser } from "@/data/portal";
import { PageHeaderProvider } from "@/hooks/usePageHeader";
import { usePortalBootstrap } from "@/hooks/usePortalBootstrap";

export function MainLayout() {
  usePortalBootstrap();

  return (
    <PageHeaderProvider>
      <div className="flex h-screen overflow-hidden text-slate-900" style={{ background: "var(--portal-bg)" }}>
        <PortalSidebar />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <PortalTopbar
            companyName={currentUser.companyName}
            partnerTier={currentUser.partnerTier}
          />

          {/* Main scrollable content */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <main className="min-h-0 flex-1 overflow-y-auto">
              {/* Inner content wrapper */}
              <div
                className="mx-auto w-full max-w-[1200px] px-4 py-5 md:px-6 md:py-6"
              >
                <Outlet />
              </div>

              {/* Footer */}
              <footer
                className="mt-8 px-6 py-4 text-center text-xs tracking-wide"
                style={{
                  background: "var(--gradient-sidebar)",
                  color: "rgba(148,163,184,0.8)",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span className="font-medium text-slate-300">WatchGuard Technologies, Inc.</span>
                <span className="mx-2 text-slate-600">·</span>
                Copyright © 2025 · All Rights Reserved
                <span className="mx-2 text-slate-600">·</span>
                <a href="#" className="text-sky-500 transition hover:text-sky-400">Privacy Policy</a>
              </footer>
            </main>
          </div>
        </div>
      </div>
    </PageHeaderProvider>
  );
}
