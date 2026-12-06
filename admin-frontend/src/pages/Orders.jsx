import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { SAMPLE_ORDERS, formatINR } from "../data/sampleData";

const FILTERS = ["All", "Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];

const ORDER_BADGE = {
  Delivered: "bg-success/10 text-success",
  Shipped: "bg-gold/25 text-ink",
  Confirmed: "bg-accent/15 text-accent",
  Processing: "bg-surface-light text-ink-muted",
  Pending: "bg-gold/15 text-ink",
  Cancelled: "bg-danger/10 text-danger",
};

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = useMemo(() => {
    if (statusFilter === "All") return SAMPLE_ORDERS;
    return SAMPLE_ORDERS.filter((o) => o.orderStatus === statusFilter);
  }, [statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fulfillment"
        title="Orders"
        description="Track customer orders, payment status, and delivery stages (sample data)."
      />

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
              statusFilter === status
                ? "bg-charcoal text-[#FFF9F0] border-charcoal"
                : "bg-surface text-ink-muted border-border hover:border-accent hover:text-ink"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Items</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Payment</th>
                <th className="px-5 py-3.5">Order Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-surface-light/60 transition-colors"
                >
                  <td className="px-5 py-3.5 font-mono font-semibold text-ink">
                    {order.id}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-ink">{order.customer}</p>
                    <p className="text-xs text-ink-muted">{order.email}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {order.date}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-ink">{order.items}</td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {formatINR(order.total)}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-medium text-ink-muted">
                    {order.paymentStatus}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        ORDER_BADGE[order.orderStatus] || "bg-surface-light text-ink"
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-ink-muted">
                    No sample orders with status "{statusFilter}".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
