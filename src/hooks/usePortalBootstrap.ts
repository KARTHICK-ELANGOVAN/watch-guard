import { useEffect } from "react";

import { loadBillingData } from "@/features/billing/billingSlice";
import { loadCatalogData } from "@/features/catalog/catalogSlice";
import { loadDashboardData } from "@/features/dashboard/dashboardSlice";
import { loadPurchaseData } from "@/features/purchase/purchaseSlice";
import { loadRenewalsData } from "@/features/renewals/renewalsSlice";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";

export function usePortalBootstrap() {
  const dispatch = useAppDispatch();
  const dashboardStatus = useAppSelector((state) => state.dashboard.status);
  const billingStatus = useAppSelector((state) => state.billing.status);
  const catalogStatus = useAppSelector((state) => state.catalog.status);
  const purchaseStatus = useAppSelector((state) => state.purchase.status);
  const renewalsStatus = useAppSelector((state) => state.renewals.status);

  useEffect(() => {
    if (dashboardStatus === "idle") {
      void dispatch(loadDashboardData());
    }

    if (billingStatus === "idle") {
      void dispatch(loadBillingData());
    }

    if (catalogStatus === "idle") {
      void dispatch(loadCatalogData());
    }

    if (purchaseStatus === "idle") {
      void dispatch(loadPurchaseData());
    }

    if (renewalsStatus === "idle") {
      void dispatch(loadRenewalsData());
    }
  }, [billingStatus, catalogStatus, dashboardStatus, dispatch, purchaseStatus, renewalsStatus]);
}
