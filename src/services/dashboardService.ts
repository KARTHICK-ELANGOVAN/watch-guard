import {
  dashboardMetrics,
  healthItems,
  quickActions,
  renewalTrend,
  revenueTrend,
  subscriptionRecords,
} from "@/data/dashboard";
import { simulateRequest } from "@/services/mockApi";

export function fetchDashboardData() {
  return simulateRequest(
    {
      metrics: dashboardMetrics,
      revenueTrend,
      renewalTrend,
      subscriptions: subscriptionRecords,
      quickActions,
      healthItems,
    },
    500,
  );
}
