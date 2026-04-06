export interface DashboardMetric {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  tone: "emerald" | "sky" | "violet" | "rose" | "amber";
  icon: "users" | "cart" | "refresh" | "receipt" | "activity";
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface SubscriptionRecord {
  id: string;
  customer: string;
  product: string;
  sku: string;
  category: "Identity" | "Network Security" | "Cloud" | "Endpoint";
  term: string;
  total: number;
  used: number;
  utilization: number;
  utilizationWidthClass: string;
  utilizationTone: "emerald" | "amber" | "rose";
  status: "Active" | "Expiring Soon" | "Expired" | "Upcoming";
  autoRenew: boolean;
  renewalDate: string;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: "receipt" | "refresh" | "tag" | "support";
}

export interface HealthItem {
  id: string;
  label: string;
  value: string;
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "customers",
    title: "Active Customers",
    value: "4",
    subtitle: "6 subscriptions",
    tone: "emerald",
    icon: "users",
  },
  {
    id: "subscriptions",
    title: "Active Subscriptions",
    value: "5",
    subtitle: "Across 4 product lines",
    tone: "sky",
    icon: "cart",
  },
  {
    id: "licenses",
    title: "Total Licenses",
    value: "1,400",
    subtitle: "1,161 utilized / 239 available",
    tone: "emerald",
    icon: "activity",
  },
  {
    id: "balance",
    title: "Outstanding Balance",
    value: "$4,280",
    subtitle: "Due by Apr 15, 2025",
    tone: "rose",
    icon: "receipt",
  },
  {
    id: "renewals",
    title: "Renewals Due",
    value: "1",
    subtitle: "Next: May 3, 2025",
    tone: "amber",
    icon: "refresh",
  },
];

export const revenueTrend: TrendPoint[] = [
  { label: "Jan", value: 42 },
  { label: "Feb", value: 56 },
  { label: "Mar", value: 48 },
  { label: "Apr", value: 68 },
  { label: "May", value: 72 },
  { label: "Jun", value: 84 },
];

export const renewalTrend: TrendPoint[] = [
  { label: "Network", value: 74 },
  { label: "Identity", value: 61 },
  { label: "Endpoint", value: 45 },
  { label: "Cloud", value: 58 },
];

export const subscriptionRecords: SubscriptionRecord[] = [
  {
    id: "sub-001",
    customer: "TechCorp Industries",
    product: "AuthPoint MFA",
    sku: "PWGTISPN1YRB5",
    category: "Identity",
    term: "1 Year",
    total: 200,
    used: 178,
    utilization: 89,
    utilizationWidthClass: "w-[89%]",
    utilizationTone: "amber",
    status: "Active",
    autoRenew: true,
    renewalDate: "30/6/2025",
  },
  {
    id: "sub-002",
    customer: "Financial Services Group",
    product: "Firebox T45 Bundle",
    sku: "T55BASAPT1YR",
    category: "Network Security",
    term: "1 Year",
    total: 50,
    used: 50,
    utilization: 100,
    utilizationWidthClass: "w-full",
    utilizationTone: "rose",
    status: "Expiring Soon",
    autoRenew: false,
    renewalDate: "3/5/2025",
  },
  {
    id: "sub-003",
    customer: "TechCorp Industries",
    product: "DNSWatchGO",
    sku: "PWGDNWATCGO1YRB4",
    category: "Network Security",
    term: "1 Year",
    total: 500,
    used: 340,
    utilization: 68,
    utilizationWidthClass: "w-[68%]",
    utilizationTone: "emerald",
    status: "Active",
    autoRenew: true,
    renewalDate: "15/12/2025",
  },
  {
    id: "sub-004",
    customer: "Healthcare Plus",
    product: "WatchGuard Cloud",
    sku: "PWGCLOUD1YRB1",
    category: "Cloud",
    term: "1 Year",
    total: 100,
    used: 88,
    utilization: 88,
    utilizationWidthClass: "w-[88%]",
    utilizationTone: "amber",
    status: "Active",
    autoRenew: true,
    renewalDate: "10/3/2026",
  },
  {
    id: "sub-005",
    customer: "Financial Services Group",
    product: "Panda Adaptive Defense 360",
    sku: "PWESAPD1YRB4",
    category: "Endpoint",
    term: "1 Year",
    total: 350,
    used: 320,
    utilization: 91,
    utilizationWidthClass: "w-[91%]",
    utilizationTone: "rose",
    status: "Active",
    autoRenew: true,
    renewalDate: "20/8/2025",
  },
  {
    id: "sub-006",
    customer: "Retail Solutions Inc",
    product: "WatchGuard EPDR",
    sku: "PWESEPDR1YRB6",
    category: "Endpoint",
    term: "1 Year",
    total: 200,
    used: 185,
    utilization: 93,
    utilizationWidthClass: "w-[93%]",
    utilizationTone: "rose",
    status: "Upcoming",
    autoRenew: false,
    renewalDate: "15/7/2025",
  },
];

export const quickActions: QuickAction[] = [
  {
    id: "view-invoices",
    title: "View Invoices",
    description: "Pay outstanding",
    icon: "receipt",
  },
  {
    id: "auto-renew",
    title: "Auto-Renew",
    description: "Manage settings",
    icon: "refresh",
  },
  {
    id: "promo",
    title: "Promo Code",
    description: "Redeem code",
    icon: "tag",
  },
  {
    id: "support",
    title: "Support",
    description: "Get help",
    icon: "support",
  },
];

export const healthItems: HealthItem[] = [
  { id: "h1", label: "Subscriptions current", value: "5 / 6" },
  { id: "h2", label: "Expiring in 30 days", value: "1" },
  { id: "h3", label: "Auto-renew enabled", value: "4" },
];
