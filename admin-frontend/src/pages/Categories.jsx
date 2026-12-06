import { useState } from "react";
import { FolderTree, Plus } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";
import { SAMPLE_CATEGORIES } from "../data/sampleData";

export default function Categories() {
  const [newName, setNewName] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    toast.success(`Category "${newName.trim()}" previewed (API connects later)`);
    setNewName("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Taxonomy"
        title="Categories"
        description="Organize store product categories and subcategories (sample data)."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 admin-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
                <tr>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Slug</th>
                  <th className="px-5 py-3.5">Products</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SAMPLE_CATEGORIES.map((cat) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-surface-light/60 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-semibold text-ink flex items-center gap-2.5">
                      <FolderTree size={16} className="text-accent" />
                      {cat.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                      {cat.slug}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-ink">
                      {cat.productsCount}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          cat.status === "Active"
                            ? "bg-success/10 text-success"
                            : "bg-surface-light text-ink-muted"
                        }`}
                      >
                        {cat.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={handleAdd} className="admin-card p-6 h-fit space-y-4">
          <h2 className="font-display font-semibold text-lg text-ink">
            Quick Add Category
          </h2>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Category Name
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Tablets"
              className="admin-input"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            <Plus size={17} />
            Add Category
          </button>
        </form>
      </div>
    </div>
  );
}
