export interface ProductCategory {
  id: string;
  label: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  iconKey: "flame" | "shield" | "globe" | "fingerprint" | "cloud";
}

export const categories: ProductCategory[] = [
  { id: "network-security", label: "Network Security" },
  { id: "endpoint", label: "Endpoint" },
  { id: "identity", label: "Identity" },
  { id: "cloud", label: "Cloud" },
];

export const products: Product[] = [
  {
    id: "firebox-m290",
    categoryId: "network-security",
    name: "Firebox M290",
    description: "High-performance network security appliance for mid-size enterprises",
    price: 2499,
    iconKey: "flame",
  },
  {
    id: "firebox-t45",
    categoryId: "network-security",
    name: "Firebox T45",
    description: "Tabletop firewall perfect for small offices and remote locations",
    price: 899,
    iconKey: "shield",
  },
  {
    id: "dns-watch-go",
    categoryId: "network-security",
    name: "DNSWatchGO",
    description: "Cloud-based DNS filtering and threat protection",
    price: 1.2,
    iconKey: "globe",
  },
  {
    id: "authpoint",
    categoryId: "identity",
    name: "AuthPoint MFA",
    description: "Secure multi-factor authentication for distributed teams",
    price: 3.5,
    iconKey: "fingerprint",
  },
  {
    id: "watchguard-cloud",
    categoryId: "cloud",
    name: "WatchGuard Cloud",
    description: "Unified cloud visibility, reporting, and compliance workflows",
    price: 12,
    iconKey: "cloud",
  },
];
