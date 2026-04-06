import { categories, products } from "@/data/catalog";
import { simulateRequest } from "@/services/mockApi";

export function fetchProductCatalog() {
  return simulateRequest({ categories, products }, 450);
}
