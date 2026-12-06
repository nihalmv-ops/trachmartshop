import { Boxes, AlertTriangle, XCircle } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";
import DashboardCard from "../components/DashboardCard";
import { SAMPLE_PRODUCTS } from "../data/sampleData";

export default function Inventory() {
  const inStock = SAMPLE_PRODUCTS.filter((p) => p.stock > 5).length;
  const lowStock = SAMPLE_PRODUCTS.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outOfStock = SAMPLE_PRODUCTS.filter((p) => p.stock === 0).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Stock Control"
        title="Inventory"
        description="Monitor product stock quantities and restock alerts (sample data)."
      />

      <div className="grid sm:grid-cols-3 gap-4">
        <DashboardCard
          title="Healthy Stock"
          value={inStock}
          subtitle="More than 5 units"
          icon={Boxes}
        />
        <DashboardCard
          title="Low Stock"
          value={lowStock}
          subtitle="1 to 5 units left"
          trend="Attention"
          trendPositive={false}
          icon={AlertTriangle}
        />
        <DashboardCard
          title="Out of Stock"
          value={outOfStock}
          subtitle="Restock required"
          trend="Critical"
          trendPositive={false}
          icon={XCircle}
        />
      </div>

      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
              <tr>
                <th className="px-5 py-3.5">SKU / ID</th>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Units</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SAMPLE_PRODUCTS.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-surface-light/60 transition-colors"
                >
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {item.id}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {item.name}
                  </td>
                  <td className="px-5 py-3.5 capitalize text-ink-muted">
                    {item.category}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-bold text-ink">
                    {item.stock}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        toast.success(`Restock preview triggered for ${item.name}`)
                      }
                      className="btn-outline text-xs py-1.5 px-3"
                    >
                      + Restock
                    </button>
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
