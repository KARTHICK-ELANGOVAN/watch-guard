import { useNavigate } from "react-router-dom";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { StatusPill } from "@/components/common/StatusPill";
import { Toggle } from "@/components/common/Toggle";
import type { SubscriptionRecord } from "@/data/dashboard";
import { routePaths } from "@/routes/paths";
import { ArrowRight } from "lucide-react";

interface SubscriptionsSnapshotProps {
  records: SubscriptionRecord[];
}

const columns: Array<DataTableColumn<SubscriptionRecord>> = [
  {
    id: "customer",
    header: "Customer",
    render: (row) => <span className="font-medium text-slate-900">{row.customer}</span>,
  },
  {
    id: "product",
    header: "Product",
    render: (row) => (
      <div>
        <p className="font-semibold text-slate-900">{row.product}</p>
        <p className="text-xs text-slate-400">{row.sku}</p>
      </div>
    ),
  },
  {
    id: "utilization",
    header: "Utilization",
    render: (row) => (
      <div className="w-32">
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
    render: (row) => <Toggle checked={row.autoRenew} />,
  },
];

export function SubscriptionsSnapshot({
  records,
}: SubscriptionsSnapshotProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Subscriptions Overview</h3>
          <p className="mt-1 text-sm text-slate-500">
            Snapshot of capacity, renewals, and customer health.
          </p>
        </div>
        <button
  type="button"
  onClick={() => navigate(routePaths.subscriptions)}
  className="flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-sky-800 transition"
>
  View All 
  <ArrowRight size={16} />
</button>
      </div>
      <DataTable
        columns={columns}
        data={records.slice(0, 4)}
        rowKey={(row) => row.id}
      />
    </div>
  );
}
