import { Link } from "react-router-dom";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
  AlertTriangle,
  ArrowRight,
  Plus,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import DashboardCard from "../components/DashboardCard";
import {
  SAMPLE_ORDERS,
  SAMPLE_PRODUCTS,
  SAMPLE_SALES_BY_CATEGORY,
  formatINR,
} from "../data/sampleData";

const STATUS_BADGE = {
  Delivered: "bg-success/10 text-success",
  Shipped: "bg-gold/25 text-ink",
  Confirmed: "bg-accent/15 text-accent",
  Processing: "bg-surface-light text-ink-muted",
  Cancelled: "bg-danger/10 text-danger",
};

export default function Dashboard() {
  const lowStockProducts = SAMPLE_PRODUCTS.filter((p) => p.stock <= 5);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Admin Dashboard"
        description="Store operations summary using sample placeholder data (Phase 7 UI architecture)."
        actions={
          <>
            <Link to="/products/add" className="btn-primary">
              <Plus size={17} />
              Add Product
            </Link>
            <Link to="/reports" className="btn-outline">
              View Reports
              <ArrowRight size={16} />
            </Link>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <DashboardCard
          title="Total Revenue"
          value={formatINR(31850000)}
          subtitle="Last 30 days"
          trend="+14.2%"
          icon={IndianRupee}
        />
        <DashboardCard
          title="Total Orders"
          value="324"
          subtitle="18 awaiting fulfillment"
          trend="+8.4%"
          icon={ShoppingBag}
        />
        <DashboardCard
          title="Catalog Products"
          value="82"
          subtitle="4 categories active"
          trend="+6 new"
          icon={Package}
        />
        <DashboardCard
          title="Customers"
          value="1,248"
          subtitle="94% active accounts"
          trend="+11.0%"
          icon={Users}
        />
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 admin-card overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-display font-semibold text-lg text-ink">
                Recent Orders
              </h2>
              <p className="text-xs text-ink-muted">
                Latest sample customer orders
              </p>
            </div>
            <Link
              to="/orders"
              className="text-xs font-semibold text-accent hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SAMPLE_ORDERS.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-surface-light/60 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-mono font-semibold text-ink">
                      {order.id}
                    </td>
                    <td className="px-5 py-3.5 text-ink">{order.customer}</td>
                    <td className="px-5 py-3.5 font-semibold text-ink">
                      {formatINR(order.total)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          STATUS_BADGE[order.orderStatus] || "bg-surface-light text-ink"
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side Widgets */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <div className="admin-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-lg text-ink">
                Low Stock Alerts
              </h2>
              <AlertTriangle size={18} className="text-accent" />
            </div>

            <div className="space-y-3">
              {lowStockProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-surface-light border border-border px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-ink-muted">{item.brand}</p>
                  </div>
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                      item.stock === 0
                        ? "bg-danger/10 text-danger"
                        : "bg-gold/25 text-ink"
                    }`}
                  >
                    {item.stock === 0 ? "Out" : `${item.stock} left`}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/inventory"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
            >
              Manage Inventory
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Category Share */}
          <div className="admin-card p-5">
            <h2 className="font-display font-semibold text-lg text-ink mb-4">
              Revenue by Category
            </h2>
            <div className="space-y-3">
              {SAMPLE_SALES_BY_CATEGORY.map((row) => (
                <div key={row.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{row.category}</span>
                    <span className="font-mono text-ink-muted">
                      {row.share} · {formatINR(row.revenue)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: row.share }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
