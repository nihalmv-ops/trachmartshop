import { useState } from "react";
import { BarChart3, IndianRupee, TrendingUp, Download } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";
import DashboardCard from "../components/DashboardCard";
import { SAMPLE_SALES_BY_CATEGORY, formatINR } from "../data/sampleData";

export default function Reports() {
  const [period, setPeriod] = useState("30d");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics"
        title="Sales Reports"
        description="Revenue breakdown by category and order volume (sample data)."
        actions={
          <>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="admin-input w-40 py-2"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <button
              type="button"
              onClick={() => toast.success("Export preview ready in later phase")}
              className="btn-outline"
            >
              <Download size={16} />
              Export
            </button>
          </>
        }
      />

      <div className="grid sm:grid-cols-3 gap-4">
        <DashboardCard
          title="Gross Revenue"
          value={formatINR(31850000)}
          subtitle={`Selected period: ${period}`}
          trend="+14.2%"
          icon={IndianRupee}
        />
        <DashboardCard
          title="Avg Order Value"
          value={formatINR(98302)}
          subtitle="Across 324 orders"
          trend="+4.1%"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Conversion Rate"
          value="3.8%"
          subtitle="Storefront checkout"
          trend="+0.6%"
          icon={BarChart3}
        />
      </div>

      <div className="admin-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display font-semibold text-lg text-ink">
            Category Revenue Breakdown
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
              <tr>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Orders</th>
                <th className="px-5 py-3.5">Units Sold</th>
                <th className="px-5 py-3.5">Revenue</th>
                <th className="px-5 py-3.5">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SAMPLE_SALES_BY_CATEGORY.map((row) => (
                <tr
                  key={row.category}
                  className="hover:bg-surface-light/60 transition-colors"
                >
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {row.category}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-ink">{row.orders}</td>
                  <td className="px-5 py-3.5 font-mono text-ink">{row.units}</td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {formatINR(row.revenue)}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-accent font-semibold">
                    {row.share}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
