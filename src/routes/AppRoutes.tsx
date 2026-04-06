import { Navigate, Route, Routes } from "react-router-dom";

import { AuthLayout } from "@/layouts/AuthLayout";
import { MainLayout } from "@/layouts/NonAuthLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { InvoicesBillingPage } from "@/pages/InvoicesBillingPage";
import { LoginPage } from "@/pages/LoginPage";
import { NewPurchasePage } from "@/pages/NewPurchasePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";
import { RenewalsPage } from "@/pages/RenewalsPage";
import { SubscriptionsPage } from "@/pages/SubscriptionsPage";
import { routePaths } from "@/routes/paths";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={routePaths.dashboard} replace />} />
      <Route element={<MainLayout />}>
        <Route path={routePaths.dashboard} element={<DashboardPage />} />
        <Route path={routePaths.subscriptions} element={<SubscriptionsPage />} />
        <Route path={routePaths.purchase} element={<NewPurchasePage />} />
        <Route path={routePaths.renewals} element={<RenewalsPage />} />
        <Route path={routePaths.billing} element={<InvoicesBillingPage />} />
        <Route path={routePaths.usageReports} element={<PlaceholderPage />} />
        <Route path={routePaths.supportTickets} element={<PlaceholderPage />} />
        <Route path={routePaths.accountSettings} element={<PlaceholderPage />} />
      </Route>
      <Route path={routePaths.auth.root} element={<AuthLayout />}>
        <Route path={routePaths.auth.login} element={<LoginPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
