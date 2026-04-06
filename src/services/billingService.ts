import {
  billingAddress,
  billingSummary,
  invoiceRecords,
  paymentMethods,
} from "@/data/billing";
import { simulateRequest } from "@/services/mockApi";

export function fetchInvoices() {
  return simulateRequest(invoiceRecords, 400);
}

export function fetchBillingSummary() {
  return simulateRequest(billingSummary, 350);
}

export function fetchPaymentMethods() {
  return simulateRequest(paymentMethods, 300);
}

export function fetchBillingAddress() {
  return simulateRequest(billingAddress, 300);
}
