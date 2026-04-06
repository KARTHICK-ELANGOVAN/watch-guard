import { useMemo, useState } from "react";
import {
  ArrowRight,
  Box,
  CalendarClock,
  CircleDollarSign,
  KeyRound,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusPill } from "@/components/common/StatusPill";
import { SummaryStat } from "@/components/common/SummaryStat";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/hooks/useAppSelector";
import { usePageHeader } from "@/hooks/usePageHeader";
import { routePaths } from "@/routes/paths";
import { formatCurrency } from "@/utils/format";

const metricIcons = {
  customers: Users,
  subscriptions: Box,
  licenses: KeyRound,
  balance: CircleDollarSign,
  renewals: CalendarClock,
};

export function DashboardPage() {
  const navigate = useNavigate();
  const [showFullHierarchy, setShowFullHierarchy] = useState(false);
  const { metrics, subscriptions, status, error } = useAppSelector(
    (state) => state.dashboard,
  );
  const { invoices } = useAppSelector((state) => state.billing);

  usePageHeader(
    useMemo(
      () => ({
        actions: undefined,
      }),
      [],
    ),
  );

  const recentInvoices = invoices.slice(0, 3);

  return (
    <div className="space-y-6 page-enter">
      {status === "loading" && <LoadingState />}
      {status === "failed" && error && <ErrorState message={error} />}

      {status === "succeeded" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {metrics.map((metric) => {
              const Icon = metricIcons[metric.id as keyof typeof metricIcons] ?? Users;

              return (
                <SummaryStat
                  key={metric.id}
                  title={metric.title}
                  value={metric.value}
                  subtitle={metric.subtitle}
                  icon={Icon}
                  tone={metric.tone}
                />
              );
            })}
          </div>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.58fr)_280px]">
            <SectionCard
              title="Active Subscriptions"
              action={
                <button
                  type="button"
                  onClick={() => navigate(routePaths.subscriptions)}
                  className="flex items-center gap-1 text-sm font-semibold text-sky-600 transition hover:text-sky-800"
                >
                  View All
                  <ArrowRight size={16} />
                </button>
              }
              contentClassName="pt-3"
            >
              <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full text-left text-[12px] lg:text-[13px]">
                  <thead className="border-b border-slate-100 text-[10px] uppercase tracking-[0.14em] text-slate-400">
                    <tr>
                      <th className="pb-3 pr-3 font-semibold">Customer</th>
                      <th className="pb-3 pr-3 font-semibold">Product</th>
                      <th className="pb-3 pr-3 font-semibold">Category</th>
                      <th className="pb-3 pr-3 font-semibold">Licenses</th>
                      <th className="pb-3 pr-3 font-semibold">Utilized</th>
                      <th className="pb-3 pr-3 font-semibold">Status</th>
                      <th className="pb-3 pr-3 font-semibold">Renewal</th>
                      <th className="pb-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.slice(0, 4).map((subscription) => (
                      <tr
                        key={subscription.id}
                        className="border-b border-slate-100 last:border-none"
                      >
                        <td className="py-3 pr-3 align-top text-slate-600">{subscription.customer}</td>
                        <td className="py-3 pr-3 align-top font-semibold text-slate-900">
                          {subscription.product}
                        </td>
                        <td className="py-3 pr-3 align-top">
                          <StatusPill
                            label={subscription.category}
                            tone={
                              subscription.category === "Identity"
                                ? "success"
                                : subscription.category === "Cloud"
                                  ? "info"
                                  : subscription.category === "Endpoint"
                                    ? "warning"
                                    : "neutral"
                            }
                          />
                        </td>
                        <td className="py-3 pr-3 align-top text-slate-600">{subscription.total}</td>
                        <td className="py-3 pr-3 align-top text-slate-600">{subscription.used}</td>
                        <td className="py-3 pr-3 align-top">
                          <StatusPill
                            label={subscription.status}
                            tone={subscription.status === "Active" ? "success" : "warning"}
                          />
                        </td>
                        <td className="py-3 pr-3 align-top text-slate-600">{subscription.renewalDate}</td>
                        <td className="py-3 align-top">
                          <div className="flex flex-col gap-1.5 text-xs font-semibold text-sky-600">
                            <button
                              type="button"
                              onClick={() => navigate(routePaths.renewals)}
                              className="text-left transition hover:text-sky-800"
                            >
                              Renew
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate(routePaths.purchase)}
                              className="text-left transition hover:text-sky-800"
                            >
                              Add Seats
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {subscriptions.slice(0, 4).map((subscription) => (
                  <div
                    key={subscription.id}
                    className="rounded-[20px] border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">{subscription.customer}</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {subscription.product}
                        </p>
                      </div>
                      <StatusPill
                        label={subscription.status}
                        tone={subscription.status === "Active" ? "success" : "warning"}
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <StatusPill
                        label={subscription.category}
                        tone={
                          subscription.category === "Identity"
                            ? "success"
                            : subscription.category === "Cloud"
                              ? "info"
                              : subscription.category === "Endpoint"
                                ? "warning"
                                : "neutral"
                        }
                      />
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">
                        Licenses {subscription.total}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">
                        Used {subscription.used}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-slate-500">Renewal</span>
                      <span className="font-medium text-slate-700">{subscription.renewalDate}</span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(routePaths.renewals)}
                        className="rounded-xl border border-sky-200 bg-white px-3 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
                      >
                        Renew
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(routePaths.purchase)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Add Seats
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <div className="space-y-4">
              <SectionCard title="Account Health Review">
                <div className="space-y-5">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-emerald-500 text-base font-semibold text-emerald-700">
                    Good
                  </div>
                  <div className="space-y-2 text-[13px] text-slate-500">
                    <p>5/6 subscriptions current</p>
                    <p>1 subscription expiring in 30 days</p>
                    <p>Auto-renew enabled on 4 subs</p>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Quick Actions">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(routePaths.purchase)}
                    className="rounded-2xl border border-sky-200 px-4 py-4 text-sm font-semibold text-slate-800 transition hover:bg-sky-50"
                  >
                    New Purchase
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(routePaths.renewals)}
                    className="rounded-2xl border border-sky-200 px-4 py-4 text-sm font-semibold text-slate-800 transition hover:bg-sky-50"
                  >
                    Renew
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(routePaths.billing)}
                    className="rounded-2xl border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    Invoices
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(routePaths.supportTickets)}
                    className="rounded-2xl border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    Support
                  </button>
                </div>
              </SectionCard>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.58fr)_280px]">
            <SectionCard title="Recent Invoices">
              <div className="space-y-3">
                {recentInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{invoice.number}</p>
                      <p className="mt-1 truncate text-[13px] text-slate-500">
                        {invoice.description}
                      </p>
                    </div>
                    <div className="ml-4 flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-900">
                          {formatCurrency(invoice.amount)}
                        </p>
                        <p className="text-xs text-slate-400">{invoice.date}</p>
                      </div>
                      <StatusPill
                        label={invoice.status}
                        tone={
                          invoice.status === "Paid"
                            ? "success"
                            : invoice.status === "Pending"
                              ? "warning"
                              : "danger"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              className="bg-[#1f3157] text-white [&_h2]:text-white [&_p]:text-slate-200"
              title="Your Account Executive"
            >
              <div className="space-y-2 text-[13px] text-slate-200">
                <p className="font-semibold text-white">Sarah Mitchell</p>
                <p>WatchGuard Partner Success</p>
                <p>Email: sarah.mitchell@watchguard.com</p>
                <p>Phone: +1 (206) 613-0895</p>
              </div>
              <Button className="mt-6 h-11 w-full rounded-2xl bg-[#d90b0b] text-white hover:bg-[#bf0909]">
                Contact Me
              </Button>
            </SectionCard>
          </div>

          <SectionCard
            title="Organization Hierarchy"
            action={
              <button
                type="button"
                onClick={() => setShowFullHierarchy((current) => !current)}
                className="text-sm font-semibold text-sky-600 hover:text-sky-800"
              >
                {showFullHierarchy ? "Show Less" : "Expand All"}
              </button>
            }
          >
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-32 rounded bg-[#d90b0b] sm:w-44 lg:w-[220px]" />
                <div>
                  <p className="text-[15px] font-semibold text-slate-900">
                    Acme IT Solutions
                  </p>
                  <p className="text-sm text-slate-500">100.00%</p>
                </div>
              </div>

              <div className="relative ml-4 border-l-2 border-slate-200 pl-4 sm:ml-7 sm:pl-7">
                <div className="absolute left-0 top-6 h-0.5 w-7 bg-slate-200" />
                <div className="flex items-center gap-3">
                  <div className="h-9 w-24 rounded bg-[#37945c] sm:w-36 lg:w-[170px]" />
                  <div>
                    <p className="text-[15px] font-semibold text-slate-900">
                      Financial Services Group
                    </p>
                    <p className="text-sm text-slate-500">84.54%</p>
                  </div>
                </div>

                <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                  <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-20 rounded bg-[#1d7fc7] sm:w-28 lg:w-[120px]" />
                    <div>
                      <p className="text-[15px] font-semibold text-slate-900">
                        Firebox T45 Bundle
                      </p>
                      <p className="text-sm text-slate-500">73.18%</p>
                    </div>
                  </div>
                </div>

                <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                  <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[88px]">
                      <div className="absolute inset-y-0 left-0 w-2.5 bg-[#1d7fc7]" />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-slate-900">
                        Panda Adaptive Defense 360
                      </p>
                      <p className="text-sm text-slate-500">11.36%</p>
                    </div>
                  </div>
                </div>

                <div className="relative mt-5 border-l-2 border-slate-200 pl-7">
                  <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[88px]">
                      <div className="absolute inset-y-0 left-0 w-2.5 bg-[#37945c]" />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-slate-900">
                        TechCorp Industries
                      </p>
                      <p className="text-sm text-slate-500">7.67%</p>
                    </div>
                  </div>

                  {showFullHierarchy && (
                    <>
                      <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                        <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                        <div className="flex items-center gap-3">
                          <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[96px]">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-[#1d7fc7]" />
                          </div>
                          <div>
                            <p className="text-[15px] font-semibold text-slate-900">
                              AuthPoint MFA
                            </p>
                            <p className="text-sm text-slate-500">4.13%</p>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                        <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                        <div className="flex items-center gap-3">
                          <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[96px]">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-[#1d7fc7]" />
                          </div>
                          <div>
                            <p className="text-[15px] font-semibold text-slate-900">
                              DNSWatchGO
                            </p>
                            <p className="text-sm text-slate-500">3.54%</p>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-5 border-l-2 border-slate-200 pl-7">
                        <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                        <div className="flex items-center gap-3">
                          <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[88px]">
                            <div className="absolute inset-y-0 left-0 w-2.5 bg-[#37945c]" />
                          </div>
                          <div>
                            <p className="text-[15px] font-semibold text-slate-900">
                              Retail Solutions Inc
                            </p>
                            <p className="text-sm text-slate-500">4.96%</p>
                          </div>
                        </div>

                        <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                          <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                          <div className="flex items-center gap-3">
                            <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[96px]">
                              <div className="absolute inset-y-0 left-0 w-1.5 bg-[#1d7fc7]" />
                            </div>
                            <div>
                              <p className="text-[15px] font-semibold text-slate-900">
                                WatchGuard EPDR
                              </p>
                              <p className="text-sm text-slate-500">4.96%</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-5 border-l-2 border-slate-200 pl-7">
                        <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                        <div className="flex items-center gap-3">
                          <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[88px]">
                            <div className="absolute inset-y-0 left-0 w-2.5 bg-[#37945c]" />
                          </div>
                          <div>
                            <p className="text-[15px] font-semibold text-slate-900">
                              Healthcare Plus
                            </p>
                            <p className="text-sm text-slate-500">2.83%</p>
                          </div>
                        </div>

                        <div className="relative mt-5 ml-4 border-l-2 border-slate-200 pl-4 sm:ml-8 sm:pl-7">
                          <div className="absolute left-0 top-5 h-0.5 w-7 bg-slate-200" />
                          <div className="flex items-center gap-3">
                            <div className="relative h-9 w-16 overflow-hidden rounded bg-slate-200 sm:w-20 lg:w-[96px]">
                              <div className="absolute inset-y-0 left-0 w-1.5 bg-[#1d7fc7]" />
                            </div>
                            <div>
                              <p className="text-[15px] font-semibold text-slate-900">
                                WatchGuard Cloud
                              </p>
                              <p className="text-sm text-slate-500">2.83%</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-500">
                  Click bars to expand and explore the hierarchy
                </p>
                <button
                  type="button"
                  onClick={() => setShowFullHierarchy((current) => !current)}
                  className="text-sm font-semibold text-sky-600 hover:text-sky-800"
                >
                  {showFullHierarchy ? "Show Less" : "Expand All"}
                </button>
              </div>
            </div>
          </SectionCard>
        </>
      )}
    </div>
  );
}

export default DashboardPage;
