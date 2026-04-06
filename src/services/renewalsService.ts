import { renewalActions, renewalBenefits, renewalRecords } from "@/data/renewals";
import { simulateRequest } from "@/services/mockApi";

export function fetchRenewalsData() {
  return simulateRequest(
    {
      actions: renewalActions,
      benefits: renewalBenefits,
      records: renewalRecords,
    },
    320,
  );
}
