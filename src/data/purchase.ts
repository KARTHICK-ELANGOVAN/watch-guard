export interface PurchaseRecord {
  id: string;
  date: string;
  customer: string;
  product: string;
  tier: string;
  seats: number;
  status: "Draft" | "Ready to Buy" | "Pending Approval" | "Purchased";
  amount: number;
}

export const purchaseRecords: PurchaseRecord[] = [
  {
    id: "pur-1",
    date: "2025-04-02",
    customer: "TechCorp Industries",
    product: "Firebox M290",
    tier: "Total Security Suite",
    seats: 25,
    status: "Ready to Buy",
    amount: 2499,
  },
  {
    id: "pur-2",
    date: "2025-03-29",
    customer: "Healthcare Plus",
    product: "WatchGuard Cloud",
    tier: "Compliance",
    seats: 120,
    status: "Pending Approval",
    amount: 3480,
  },
  {
    id: "pur-3",
    date: "2025-03-25",
    customer: "Financial Services Group",
    product: "AuthPoint MFA",
    tier: "Premium",
    seats: 180,
    status: "Purchased",
    amount: 980,
  },
  {
    id: "pur-4",
    date: "2025-03-21",
    customer: "Retail Solutions Inc",
    product: "WatchGuard EPDR",
    tier: "Advanced",
    seats: 200,
    status: "Draft",
    amount: 2240,
  },
  {
    id: "pur-5",
    date: "2025-03-19",
    customer: "TechCorp Industries",
    product: "DNSWatchGO",
    tier: "Standard",
    seats: 100,
    status: "Ready to Buy",
    amount: 120,
  },
  {
    id: "pur-6",
    date: "2025-03-14",
    customer: "Healthcare Plus",
    product: "Firebox T45",
    tier: "Basic Security Suite",
    seats: 10,
    status: "Purchased",
    amount: 899,
  },
  {
    id: "pur-7",
    date: "2025-03-10",
    customer: "Acme IT Solutions",
    product: "Panda Adaptive Defense 360",
    tier: "Business",
    seats: 75,
    status: "Pending Approval",
    amount: 1830,
  },
  {
    id: "pur-8",
    date: "2025-03-07",
    customer: "Financial Services Group",
    product: "WatchGuard Cloud",
    tier: "Visibility",
    seats: 45,
    status: "Draft",
    amount: 720,
  },
];
