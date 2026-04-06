export const routePaths = {
  dashboard: "/dashboard",
  subscriptions: "/subscriptions",
  purchase: "/purchase",
  renewals: "/renewals",
  billing: "/invoices-billing",
  usageReports: "/usage-reports",
  supportTickets: "/support-tickets",
  accountSettings: "/account-settings",
  auth: {
    root: "/auth",
    login: "/auth/login",
  },
} as const;

const pageMeta = {
  [routePaths.dashboard]: {
    title: "Dashboard",
    breadcrumb: "Partner Portal / Dashboard",
    description: "Overview of revenue, renewals, subscriptions, and billing performance.",
  },
  [routePaths.subscriptions]: {
    title: "My Subscriptions",
    breadcrumb: "Partner Portal / My Subscriptions",
    description: "Monitor subscription utilization, auto-renew, and customer health in one place.",
  },
  [routePaths.purchase]: {
    title: "New Purchase",
    breadcrumb: "Partner Portal / New Purchase",
    description: "Browse products and place new WatchGuard orders.",
  },
  [routePaths.renewals]: {
    title: "Renewals & Account Management",
    breadcrumb: "Partner Portal / Renewals & Account Management",
    description: "Track upcoming expirations, prioritize urgent accounts, and manage retention workflows.",
  },
  [routePaths.billing]: {
    title: "Invoices & Billing",
    breadcrumb: "Partner Portal / Invoices & Billing",
    description: "Review invoice status, payment methods, and account balances from a unified billing view.",
  },
  [routePaths.usageReports]: {
    title: "Usage Reports",
    breadcrumb: "Partner Portal / Usage Reports",
    description: "Usage analytics are not implemented yet.",
  },
  [routePaths.supportTickets]: {
    title: "Support Tickets",
    breadcrumb: "Partner Portal / Support Tickets",
    description: "Support tools are not implemented yet.",
  },
  [routePaths.accountSettings]: {
    title: "Account Settings",
    breadcrumb: "Partner Portal / Account Settings",
    description: "Account settings are not implemented yet.",
  },
  [routePaths.auth.login]: {
    title: "Partner Sign In",
    breadcrumb: "Partner Portal / Sign In",
    description: "Access the MSP experience through the shared auth layout.",
  },
} as const;

export function resolvePageMeta(pathname: string) {
  return (
    pageMeta[pathname as keyof typeof pageMeta] ?? {
      title: "Portal",
      breadcrumb: "Partner Portal",
      description: "Modernized WatchGuard partner experience.",
    }
  );
}
