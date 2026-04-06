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
      <div className="flex h-screen overflow-hidden bg-[#eff3f8] text-slate-900">
      <PortalSidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <PortalTopbar
          companyName={currentUser.companyName}
          partnerTier={currentUser.partnerTier}
        />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <main className="min-h-0 flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-[1180px] px-3 py-4 md:px-5">
              <Outlet />
            </div>
            <footer className="mt-8 border-t border-slate-200 bg-[#24375f] px-6 py-4 text-center text-sm text-slate-200">
              Copyright © 2025 WatchGuard Technologies, Inc. All Rights Reserved
            </footer>
          </main>
        </div>
      </div>
      </div>
    </PageHeaderProvider>
  );
}
