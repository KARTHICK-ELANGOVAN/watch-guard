import { useMemo, useState } from "react";
import { CheckCircle2, Minus, Plus, RefreshCw, ShoppingCart, TrendingUp } from "lucide-react";

import { ErrorState } from "@/components/common/ErrorState";
import { SectionCard } from "@/components/common/SectionCard";
import { ActionTile } from "@/components/renewals/ActionTile";
import { useAppSelector } from "@/hooks/useAppSelector";
import { usePageHeader } from "@/hooks/usePageHeader";
import { formatCurrency } from "@/utils/format";

const actionConfig = {
  renew: {
    icon: RefreshCw,
    iconClassName: "bg-sky-100 text-sky-600",
  },
  add: {
    icon: Plus,
    iconClassName: "bg-emerald-100 text-emerald-600",
  },
  upgrade: {
    icon: TrendingUp,
    iconClassName: "bg-violet-100 text-violet-600",
  },
  browse: {
    icon: ShoppingCart,
    iconClassName: "bg-amber-100 text-amber-600",
  },
};

const tierPlans = [
  { name: "Basic", price: 50, features: ["Core Features", "24/7 Support"], current: false },
  {
    name: "Professional",
    price: 100,
    features: ["Core Features", "24/7 Support", "Advanced Analytics"],
    current: true,
  },
  {
    name: "Enterprise",
    price: 150,
    features: ["Core Features", "24/7 Support", "Advanced Analytics", "Dedicated Manager"],
    current: false,
  },
];

const browseProducts = [
  { name: "AuthPoint MFA", description: "Recommended for remote workforce security" },
  { name: "DNSWatchGO", description: "Add cloud DNS filtering for roaming users" },
  { name: "WatchGuard Cloud", description: "Expand centralized visibility and reporting" },
];

export function RenewalsPage() {
  const { actions, benefits, records, status, error } = useAppSelector(
    (state) => state.renewals,
  );
  const [activeAction, setActiveAction] = useState("renew");
  const [customerFilter, setCustomerFilter] = useState("All Customers");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedRenewals, setSelectedRenewals] = useState<Record<string, boolean>>({});

  usePageHeader(useMemo(() => ({ actions: undefined }), []));

  const visibleRecords =
    customerFilter === "All Customers"
      ? records
      : records.filter((record) => record.customer === customerFilter);

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + delta),
    }));
  };

  const customers = ["All Customers", ...new Set(records.map((record) => record.customer))];
  const selectedRenewalTotal = visibleRecords.reduce((total, record) => {
    if (!selectedRenewals[record.id]) {
      return total;
    }

    return total + Math.round(record.annualValue / 10);
  }, 0);
  const hasSelectedRenewals = visibleRecords.some((record) => selectedRenewals[record.id]);

  const toggleRenewal = (id: string) => {
    setSelectedRenewals((current) => ({
      ...current,
      [id]: !current[id],
    }));
  };

  const renderActionContent = () => {
    if (activeAction === "renew") {
      return (
        <SectionCard
          title="Subscriptions Due for Renewal"
          action={
            <select
              value={customerFilter}
              onChange={(event) => setCustomerFilter(event.target.value)}
              className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            >
              {customers.map((customer) => (
                <option key={customer}>{customer}</option>
              ))}
            </select>
          }
        >
          <div className="space-y-4">
            {visibleRecords.map((record) => (
              <button
                type="button"
                key={record.id}
                onClick={() => toggleRenewal(record.id)}
                className={`flex w-full flex-col gap-4 rounded-[20px] border px-5 py-5 text-left transition sm:flex-row sm:items-center sm:justify-between ${
                  selectedRenewals[record.id]
                    ? "border-sky-300 bg-sky-50/40 shadow-[0_14px_28px_-24px_rgba(14,165,233,0.8)]"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <div className="flex min-w-0 items-start gap-4">
                  <span
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 transition ${
                      selectedRenewals[record.id]
                        ? "border-sky-600 bg-sky-600 text-white"
                        : "border-slate-300 bg-white text-transparent"
                    }`}
                  >
                    <CheckCircle2 size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{record.customer}</p>
                    <p className="truncate text-[1.05rem] font-semibold text-slate-900">{record.product}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {record.status === "Expired" ? "Expired" : `${record.product.includes("Cloud") ? "100" : record.product.includes("AuthPoint") ? "200" : record.product.includes("DNS") ? "500" : record.product.includes("Panda") ? "350" : "50"} licenses | Expires ${record.expiryDate.replaceAll("-", "/")}`}
                    </p>
                  </div>
                </div>
                <div className="min-w-0 text-right">
                  <p className="text-[1.05rem] font-semibold text-slate-900">
                    {formatCurrency(Math.round(record.annualValue / 10))}
                  </p>
                  <p className="text-xs text-slate-400">per year</p>
                </div>
              </button>
            ))}
            {hasSelectedRenewals && (
              <div className="border-t border-slate-200 pt-6">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <p className="text-[1.15rem] font-semibold text-slate-900">Total Renewal Cost</p>
                  <p className="text-[1.15rem] font-semibold text-[#d90b0b]">
                    {formatCurrency(selectedRenewalTotal)}
                  </p>
                </div>
                <button
                  type="button"
                  className="w-full rounded-2xl bg-[#f27a17] px-5 py-4 text-base font-semibold text-white transition hover:bg-[#dd6d13]"
                >
                  Proceed to Renewal
                </button>
              </div>
            )}
          </div>
        </SectionCard>
      );
    }

    if (activeAction === "add") {
      return (
        <SectionCard
          title="Add Licenses to Existing Subscriptions"
          action={
            <select
              value={customerFilter}
              onChange={(event) => setCustomerFilter(event.target.value)}
              className="h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            >
              {customers.map((customer) => (
                <option key={customer}>{customer}</option>
              ))}
            </select>
          }
        >
          <div className="space-y-4">
            {visibleRecords.map((record) => (
              <div
                key={record.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-100 px-4 py-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div>
                  <p className="text-xs text-slate-400">{record.customer}</p>
                  <p className="font-semibold text-slate-900">{record.product}</p>
                  <p className="text-sm text-slate-500">
                    Current: {record.product.includes("Cloud") ? "88 / 100" : record.product.includes("AuthPoint") ? "178 / 200" : record.product.includes("DNS") ? "340 / 500" : record.product.includes("Panda") ? "320 / 350" : "50 / 50"} licenses
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm text-slate-500">Add licenses:</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(record.id, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100"
                    >
                      <Minus size={14} />
                    </button>
                    <div className="flex h-8 min-w-10 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm">
                      {quantities[record.id] ?? 0}
                    </div>
                    <button
                      type="button"
                      onClick={() => updateQuantity(record.id, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">${Math.max(12, Math.round(record.annualValue / 160))}</p>
                    <p className="text-xs text-slate-400">/license/year</p>
                  </div>
                  <button className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    }

    if (activeAction === "upgrade") {
      return (
        <SectionCard title="Upgrade Your Subscription Tiers">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tierPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border px-5 py-5 ${
                  plan.current ? "border-rose-400 bg-rose-50/30" : "border-slate-200 bg-white"
                }`}
              >
                <p className="text-2xl font-semibold text-slate-900">{plan.name}</p>
                <p className="mt-3 text-4xl font-semibold text-[#d90b0b]">
                  ${plan.price}
                  <span className="text-base text-slate-500">/mo</span>
                </p>
                <div className="mt-5 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-emerald-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <button
                  className={`mt-6 h-11 w-full rounded-2xl text-sm font-semibold ${
                    plan.current
                      ? "bg-[#d90b0b] text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {plan.current ? "Current Plan" : "Upgrade"}
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    }

    return (
      <SectionCard title="Browse New Products">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {browseProducts.map((product) => (
            <div key={product.name} className="rounded-3xl border border-slate-200 bg-white px-5 py-5">
              <p className="text-lg font-semibold text-slate-900">{product.name}</p>
              <p className="mt-2 text-sm text-slate-500">{product.description}</p>
              <button className="mt-6 w-full rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto">
                Explore
              </button>
            </div>
          ))}
        </div>
      </SectionCard>
    );
  };

  return (
    <div className="space-y-6 page-enter">
      {status === "failed" && error && <ErrorState message={error} />}

      <SectionCard
        className="overflow-hidden border-none bg-[#24375f] text-white"
        contentClassName="px-6 py-7"
      >
        <h2 className="text-[2rem] font-semibold tracking-tight">
          Manage + Expand Subscriptions
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Select an action below to renew, expand, or enhance your WatchGuard services.
        </p>
      </SectionCard>

      {status === "succeeded" && (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {actions.map((action) => {
              const config = actionConfig[action.id as keyof typeof actionConfig];
              return (
                <ActionTile
                  key={action.id}
                  title={action.title}
                  description={action.description}
                  icon={config.icon}
                  iconClassName={config.iconClassName}
                  active={activeAction === action.id}
                  onClick={() => setActiveAction(action.id)}
                />
              );
            })}
          </div>

          {renderActionContent()}

          <SectionCard className="border border-emerald-200 bg-emerald-50/70">
            <div className="grid gap-6 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 text-emerald-500" />
                  <div>
                    <p className="font-semibold text-slate-900">{benefit.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </>
      )}
    </div>
  );
}
