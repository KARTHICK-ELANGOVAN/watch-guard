import { useMemo, useState } from "react";
import { Eye, Receipt, Tag, TriangleAlert, RefreshCw } from "lucide-react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ErrorState } from "@/components/common/ErrorState";
import { FilterBar } from "@/components/common/FilterBar";
import { Pagination } from "@/components/common/Pagination";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusPill } from "@/components/common/StatusPill";
import { TableSkeleton } from "@/components/common/TableSkeleton";
import { Toggle } from "@/components/common/Toggle";
import { QuickActions } from "@/components/dashboard/QuickActions";
import type { SubscriptionRecord } from "@/data/dashboard";
import { useAppSelector } from "@/hooks/useAppSelector";
import { useDataTable, type SortDirection } from "@/hooks/useDataTable";
import { usePageHeader } from "@/hooks/usePageHeader";

const columns: Array<DataTableColumn<SubscriptionRecord>> = [
  {
    id: "customer",
    header: "Customer",
    sortable: true,
    render: (row) => row.customer,
  },
  {
    id: "product",
    header: "Product",
    sortable: true,
    render: (row) => (
      <div>
        <p className="font-semibold text-slate-900">{row.product}</p>
        <p className="text-xs text-slate-400">{row.sku}</p>
      </div>
    ),
  },
  {
    id: "category",
    header: "Category",
    sortable: true,
    render: (row) => (
      <StatusPill
        label={row.category}
        tone={
          row.category === "Identity"
            ? "success"
            : row.category === "Cloud"
              ? "info"
              : row.category === "Endpoint"
                ? "warning"
                : "neutral"
        }
      />
    ),
  },
  {
    id: "term",
    header: "Term",
    sortable: true,
    render: (row) => row.term,
  },
  {
    id: "total",
    header: "Total",
    sortable: true,
    render: (row) => row.total,
  },
  {
    id: "used",
    header: "Used",
    sortable: true,
    render: (row) => row.used,
  },
  {
    id: "utilization",
    header: "Utilization",
    sortable: true,
    render: (row) => (
      <div className="w-24">
        <div className="h-2 rounded-full bg-slate-100">
          <div
            className={`${row.utilizationWidthClass} h-2 rounded-full ${
              row.utilizationTone === "emerald"
                ? "bg-emerald-500"
                : row.utilizationTone === "amber"
                  ? "bg-amber-500"
                  : "bg-rose-500"
            }`}
          />
        </div>
        <p className="mt-2 text-xs font-semibold text-slate-600">{row.utilization}%</p>
      </div>
    ),
  },
  {
    id: "status",
    header: "Status",
    sortable: true,
    render: (row) => (
      <StatusPill
        label={row.status}
        tone={
          row.status === "Active"
            ? "success"
            : row.status === "Upcoming"
              ? "info"
              : row.status === "Expired"
                ? "danger"
                : "warning"
        }
      />
    ),
  },
  {
    id: "autoRenew",
    header: "Auto-Renew",
    sortable: true,
    render: (row) => <Toggle checked={row.autoRenew} />,
  },
  {
    id: "renewalDate",
    header: "Renewal",
    sortable: true,
    render: (row) => row.renewalDate,
  },
  {
    id: "actions",
    header: "Actions",
    render: () => (
      <div className="flex gap-3 text-sm font-semibold">
        <button type="button" className="text-sky-600">
          Renew
        </button>
        <button type="button" className="text-sky-600">
          Add Seats
        </button>
        <button type="button" className="inline-flex items-center gap-1 text-sky-600">
          <Eye size={14} />
          View
        </button>
      </div>
    ),
  },
];

export function SubscriptionsPage() {
  const { subscriptions, quickActions, status, error } = useAppSelector(
    (state) => state.dashboard,
  );
  const [search, setSearch] = useState("");
  const [customerFilter, setCustomerFilter] = useState("All Customers");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sortKey, setSortKey] = useState("customer");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  usePageHeader(useMemo(() => ({ actions: undefined }), []));

  const { data, page, setPage, totalPages, totalItems } = useDataTable({
    data: subscriptions,
    searchQuery: search,
    searchFields: [(row) => row.customer, (row) => row.product, (row) => row.sku],
    filterFn: (row) =>
      (customerFilter === "All Customers" || row.customer === customerFilter) &&
      (categoryFilter === "All Categories" || row.category === categoryFilter) &&
      (statusFilter === "All Status" || row.status === statusFilter),
    sortKey,
    sortDirection,
    sortMap: {
      customer: (row) => row.customer,
      product: (row) => row.product,
      category: (row) => row.category,
      term: (row) => row.term,
      total: (row) => row.total,
      used: (row) => row.used,
      utilization: (row) => row.utilization,
      status: (row) => row.status,
      autoRenew: (row) => Number(row.autoRenew),
      renewalDate: (row) => row.renewalDate,
    },
    pageSize: 6,
  });

  const handleSort = (key: string) => {
    setPage(1);
    if (sortKey === key) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDirection("asc");
  };

  const customers = [
    "All Customers",
    ...new Set(subscriptions.map((subscription) => subscription.customer)),
  ];
  const categories = [
    "All Categories",
    ...new Set(subscriptions.map((subscription) => subscription.category)),
  ];

  return (
    <div className="space-y-6 page-enter">
      <SectionCard
        title="Subscription Inventory"
        subtitle={`Structured, filterable view across ${totalItems} active customer subscriptions.`}
      >
        <div className="space-y-5">
          <FilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search by product name, SKU, or customer..."
          >
            <select
              value={customerFilter}
              onChange={(event) => setCustomerFilter(event.target.value)}
              className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none focus:border-sky-300 focus:bg-white focus:ring-4 focus:ring-sky-100"
            >
              {customers.map((customer) => (
                <option key={customer}>{customer}</option>
              ))}
            </select>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none focus:border-sky-300 focus:bg-white focus:ring-4 focus:ring-sky-100"
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none focus:border-sky-300 focus:bg-white focus:ring-4 focus:ring-sky-100"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Expiring Soon</option>
              <option>Upcoming</option>
              <option>Expired</option>
            </select>
          </FilterBar>

          {status === "loading" && <TableSkeleton columns={11} />}
          {status === "failed" && error && <ErrorState message={error} />}
          {status === "succeeded" && (
            <>
              <DataTable
                columns={columns}
                data={data}
                rowKey={(row) => row.id}
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSort={handleSort}
              />
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </SectionCard>

      <SectionCard title="Quick Actions">
        <QuickActions
          items={quickActions.map((item) => ({
            label: item.title,
            description: item.description,
            icon:
              item.icon === "receipt"
                ? Receipt
                : item.icon === "refresh"
                  ? RefreshCw
                  : item.icon === "tag"
                    ? Tag
                    : TriangleAlert,
          }))}
        />
      </SectionCard>
    </div>
  );
}
