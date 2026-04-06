import { SectionCard } from "@/components/common/SectionCard";

export function PlaceholderPage() {
  return (
    <SectionCard title="Coming Soon">
      <p className="text-sm text-slate-500">
        This section is reserved so sidebar navigation highlights correctly without affecting Dashboard.
      </p>
    </SectionCard>
  );
}
