import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";
import { SAMPLE_PRODUCTS, formatINR } from "../data/sampleData";

export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_PRODUCTS.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Catalog"
        title="Products"
        description="Manage store products, pricing, and availability (sample data preview)."
        actions={
          <Link to="/products/add" className="btn-primary">
            <Plus size={17} />
            Add Product
          </Link>
        }
      />

      {/* Filter Bar */}
      <div className="admin-card p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name or brand..."
            className="admin-input pl-10"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="admin-input sm:w-48"
        >
          <option value="all">All Categories</option>
          <option value="laptop">Laptops</option>
          <option value="mobile">Mobiles</option>
        </select>
      </div>

      {/* Table */}
      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Stock</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-surface-light/60 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-11 h-11 rounded-xl object-cover bg-surface-light border border-border shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-ink truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-ink-muted">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 capitalize text-ink-muted">
                    {product.category}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {formatINR(product.price)}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-ink">
                    {product.stock}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        product.stock === 0
                          ? "bg-danger/10 text-danger"
                          : product.stock <= 5
                          ? "bg-gold/25 text-ink"
                          : "bg-success/10 text-success"
                      }`}
                    >
                      {product.stock === 0
                        ? "Out of Stock"
                        : product.stock <= 5
                        ? "Low Stock"
                        : "In Stock"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/products/edit/${product.id}`}
                        className="p-2 rounded-lg border border-border bg-surface-light text-ink hover:border-accent hover:text-accent transition"
                        title="Edit product"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          toast("Delete action connects to backend in a later phase.")
                        }
                        className="p-2 rounded-lg border border-border bg-surface-light text-danger hover:bg-danger hover:text-white hover:border-danger transition"
                        title="Delete product"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-ink-muted">
                    No sample products match your filter.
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
