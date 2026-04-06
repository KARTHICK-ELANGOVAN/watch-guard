export interface InvoiceRecord {
  id: string;
  customer: string;
  number: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed";
}

export interface BillingSummary {
  currentBalance: number;
  lastPayment: number;
  lastPaymentDate: string;
  nextInvoiceDue: string;
}

export interface PaymentMethod {
  id: string;
  label: string;
  expiry: string;
  default: boolean;
}

export interface BillingAddress {
  company: string;
  lines: string[];
}

export const invoiceRecords: InvoiceRecord[] = [
  {
    id: "inv-1",
    customer: "TechCorp Industries",
    number: "INV-2025-0312",
    date: "2025-01-03",
    description: "AuthPoint MFA Renewal - 200 licenses",
    amount: 12400,
    status: "Paid",
  },
  {
    id: "inv-2",
    customer: "TechCorp Industries",
    number: "INV-2025-0211",
    date: "2025-01-02",
    description: "DNSWatchGO Additional Licenses - 100 seats",
    amount: 3200,
    status: "Paid",
  },
  {
    id: "inv-3",
    customer: "Financial Services Group",
    number: "INV-2025-0401",
    date: "2025-01-04",
    description: "Panda Adaptive Defense 360 Renewal",
    amount: 4280,
    status: "Pending",
  },
  {
    id: "inv-4",
    customer: "Financial Services Group",
    number: "INV-2025-0115",
    date: "2025-01-15",
    description: "Firebox T45 Bundle Annual Service",
    amount: 8900,
    status: "Paid",
  },
  {
    id: "inv-5",
    customer: "Healthcare Plus",
    number: "INV-2025-0206",
    date: "2025-02-06",
    description: "WatchGuard Cloud Usage Expansion",
    amount: 2150,
    status: "Pending",
  },
  {
    id: "inv-6",
    customer: "Retail Solutions Inc",
    number: "INV-2025-0221",
    date: "2025-02-21",
    description: "EPDR Seat Purchase",
    amount: 1980,
    status: "Failed",
  },
  {
    id: "inv-7",
    customer: "Acme IT Solutions",
    number: "INV-2025-0302",
    date: "2025-03-02",
    description: "Partner Program Annual Fee",
    amount: 950,
    status: "Paid",
  },
  {
    id: "inv-8",
    customer: "Healthcare Plus",
    number: "INV-2025-0316",
    date: "2025-03-16",
    description: "Cloud Compliance Add-on",
    amount: 1320,
    status: "Pending",
  },
];

export const billingSummary: BillingSummary = {
  currentBalance: 4280,
  lastPayment: 12400,
  lastPaymentDate: "1/3/2025",
  nextInvoiceDue: "May 1, 2025",
};

export const paymentMethods: PaymentMethod[] = [
  {
    id: "pm-1",
    label: "Visa ending in 4242",
    expiry: "Expires 12/2026",
    default: true,
  },
  {
    id: "pm-2",
    label: "Mastercard ending in 2456",
    expiry: "Expires 08/2027",
    default: false,
  },
];

export const billingAddress: BillingAddress = {
  company: "Acme IT Solutions",
  lines: [
    "123 Business Park Drive",
    "Suite 400",
    "San Francisco, CA 94107",
    "United States",
  ],
};
