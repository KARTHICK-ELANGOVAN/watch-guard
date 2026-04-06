import { useMemo, useState } from "react";
import { Download, Eye } from "lucide-react";

import { ErrorState } from "@/components/common/ErrorState";
import { LoadingState } from "@/components/common/LoadingState";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusPill } from "@/components/common/StatusPill";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/hooks/useAppSelector";
import { usePageHeader } from "@/hooks/usePageHeader";
import { formatCurrency, formatDate } from "@/utils/format";

export function InvoicesBillingPage() {
  const { invoices, summary, paymentMethods, billingAddress, status, error } =
    useAppSelector((state) => state.billing);
  const [customerFilter, setCustomerFilter] = useState("All Customers");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [autoRenewEnabled, setAutoRenewEnabled] = useState(true);

  usePageHeader(useMemo(() => ({ actions: undefined }), []));

  const customers = ["All Customers", ...new Set(invoices.map((invoice) => invoice.customer))];
  const filteredInvoices = invoices.filter(
    (invoice) =>
      (customerFilter === "All Customers" || invoice.customer === customerFilter) &&
      (statusFilter === "All Status" || invoice.status === statusFilter),
  );

  return (
    <div className="space-y-6 page-enter">
      {status === "loading" && <LoadingState />}
      {status === "failed" && error && <ErrorState message={error} />}

      {status === "succeeded" && summary && billingAddress && (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.45fr)_320px]">
          <SectionCard title="Invoices">
            <div className="space-y-5">
              <div className="flex flex-col gap-3 lg:flex-row">
                <select
                  value={customerFilter}
                  onChange={(event) => setCustomerFilter(event.target.value)}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                >
                  {customers.map((customer) => (
                    <option key={customer}>{customer}</option>
                  ))}
                </select>
                <select
                  defaultValue="All Time"
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                >
                  <option>All Time</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                >
                  <option>All Status</option>
                  <option>Paid</option>
                  <option>Pending</option>
                  <option>Failed</option>
                </select>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full border-separate border-spacing-y-2 text-left lg:border-spacing-y-3">
                  <thead>
                    <tr className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      <th className="pb-2 pr-3 font-semibold">Customer</th>
                      <th className="pb-2 pr-3 font-semibold">Invoice</th>
                      <th className="pb-2 pr-3 font-semibold">Date</th>
                      <th className="pb-2 pr-3 font-semibold">Description</th>
                      <th className="pb-2 pr-3 font-semibold">Amount</th>
                      <th className="pb-2 pr-3 font-semibold">Status</th>
                      <th className="pb-2 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice) => (
                      <tr key={invoice.id} className="bg-slate-50 text-[13px] text-slate-700">
                        <td className="rounded-l-2xl px-3 py-3.5 align-top">{invoice.customer}</td>
                        <td className="px-3 py-3.5 align-top font-semibold text-slate-900">{invoice.number}</td>
                        <td className="px-3 py-3.5 align-top">{formatDate(invoice.date)}</td>
                        <td className="px-3 py-3.5 align-top">{invoice.description}</td>
                        <td className="px-3 py-3.5 align-top font-semibold text-slate-900">
                          {formatCurrency(invoice.amount)}
                        </td>
                        <td className="px-3 py-3.5 align-top">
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
                        </td>
                        <td className="rounded-r-2xl px-3 py-3.5 align-top">
                          <div className="flex items-center gap-3 text-xs font-semibold text-sky-600">
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 transition hover:text-sky-800"
                            >
                              <Eye size={14} />
                              View
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 transition hover:text-sky-800"
                            >
                              <Download size={14} />
                              PDF
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {filteredInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="rounded-[20px] border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">{invoice.customer}</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {invoice.number}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">{invoice.description}</p>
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
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Date</p>
                        <p className="mt-1 font-medium text-slate-700">{formatDate(invoice.date)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Amount</p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {formatCurrency(invoice.amount)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        <Download size={14} />
                        PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          <div className="space-y-6">
            <SectionCard title="Billing Summary">
              <p className="text-sm text-slate-500">Current Balance</p>
              <p className="mt-2 text-5xl font-semibold tracking-tight text-[#d90b0b]">
                {formatCurrency(summary.currentBalance)}
              </p>
              <div className="mt-6 space-y-4 border-t border-slate-100 pt-5 text-sm text-slate-500">
                <div>
                  <p>Last Payment</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {formatCurrency(summary.lastPayment)}
                  </p>
                  <p>{summary.lastPaymentDate}</p>
                </div>
                <div>
                  <p>Next Invoice Due</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {summary.nextInvoiceDue}
                  </p>
                </div>
              </div>
              <Button className="mt-6 h-12 w-full rounded-2xl bg-[#d90b0b] text-white hover:bg-[#bf0909]">
                Pay Outstanding Balance
              </Button>
            </SectionCard>

            <SectionCard title="Payment Methods" action={<button className="text-sm font-semibold text-sky-600">+ Add New</button>}>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="rounded-2xl border border-sky-200 px-4 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{method.label}</p>
                        <p className="mt-1 text-sm text-slate-500">{method.expiry}</p>
                      </div>
                      {method.default && <StatusPill label="Default" tone="success" />}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Billing Address">
              <p className="font-semibold text-slate-900">{billingAddress.company}</p>
              <div className="mt-3 space-y-1 text-sm text-slate-500">
                {billingAddress.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <button type="button" className="mt-4 text-sm font-semibold text-sky-600">
                Edit Address
              </button>
            </SectionCard>

            <SectionCard title="Auto-Renew Settings">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">Enable auto-renew for all subscriptions</p>
                  <p className="mt-2 text-sm text-slate-500">
                    When enabled, your subscriptions will automatically renew before expiration using your default payment method.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoRenewEnabled}
                  aria-pressed={autoRenewEnabled}
                  onClick={() => setAutoRenewEnabled((current) => !current)}
                  className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 ${
                    autoRenewEnabled
                      ? "border-emerald-500 bg-emerald-500 shadow-[0_8px_18px_-10px_rgba(16,185,129,0.8)]"
                      : "border-slate-300 bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-sm transition-all duration-300 ${
                      autoRenewEnabled ? "left-7" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </SectionCard>
          </div>
        </div>
      )}
    </div>
  );
}
