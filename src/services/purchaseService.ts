import { purchaseRecords } from "@/data/purchase";
import { simulateRequest } from "@/services/mockApi";

export function fetchPurchaseData() {
  return simulateRequest({ records: purchaseRecords }, 420);
}
