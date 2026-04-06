export interface RenewalAction {
  id: string;
  title: string;
  description: string;
}

export interface RenewalRecord {
  id: string;
  customer: string;
  product: string;
  expiryDate: string;
  annualValue: number;
  status: "Active" | "Upcoming" | "Expired";
  urgency: "normal" | "warning" | "critical";
  autoRenew: boolean;
}

export const renewalActions: RenewalAction[] = [
  {
    id: "renew",
    title: "Renew Existing Subscriptions",
    description: "Extend current contracts with a guided renewal flow.",
  },
  {
    id: "add",
    title: "Add Licenses / Seats",
    description: "Increase capacity for customers without leaving the portal.",
  },
  {
    id: "upgrade",
    title: "Upgrade Tier / Level",
    description: "Move customers into advanced plans with better margin visibility.",
  },
  {
    id: "browse",
    title: "Browse New Products",
    description: "Cross-sell adjacent WatchGuard solutions from one workspace.",
  },
];

export const renewalBenefits = [
  {
    title: "Subscriptions Updated",
    description: "Licenses adjusted instantly",
  },
  {
    title: "Confirmation + Invoice",
    description: "Emailed to MSP",
  },
  {
    title: "Auto-Provisioned",
    description: "No manual steps",
  },
  {
    title: "Health Review",
    description: "Proactive alerts",
  },
];

export const renewalRecords: RenewalRecord[] = [
  {
    id: "ren-1",
    customer: "Financial Services Group",
    product: "Firebox T45 Bundle",
    expiryDate: "2025-05-03",
    annualValue: 8900,
    status: "Upcoming",
    urgency: "critical",
    autoRenew: false,
  },
  {
    id: "ren-2",
    customer: "TechCorp Industries",
    product: "AuthPoint MFA",
    expiryDate: "2025-06-30",
    annualValue: 12400,
    status: "Active",
    urgency: "normal",
    autoRenew: true,
  },
  {
    id: "ren-3",
    customer: "Retail Solutions Inc",
    product: "WatchGuard EPDR",
    expiryDate: "2025-07-15",
    annualValue: 2240,
    status: "Upcoming",
    urgency: "warning",
    autoRenew: false,
  },
  {
    id: "ren-4",
    customer: "Healthcare Plus",
    product: "WatchGuard Cloud",
    expiryDate: "2026-03-10",
    annualValue: 3480,
    status: "Active",
    urgency: "normal",
    autoRenew: true,
  },
  {
    id: "ren-5",
    customer: "Acme IT Solutions",
    product: "Legacy Panda EPP",
    expiryDate: "2025-02-20",
    annualValue: 980,
    status: "Expired",
    urgency: "critical",
    autoRenew: false,
  },
];
