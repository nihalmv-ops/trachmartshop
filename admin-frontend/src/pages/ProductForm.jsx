import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";
import { SAMPLE_PRODUCTS } from "../data/sampleData";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const existing = isEdit
    ? SAMPLE_PRODUCTS.find((item) => item.id === id)
    : null;

  const [form, setForm] = useState({
    name: existing?.name || "",
    brand: existing?.brand || "",
    category: existing?.category || "laptop",
    price: existing?.price || "",
    discountPrice: existing?.discountPrice || "",
    stock: existing?.stock ?? 10,
    processor: existing?.specs?.processor || "",
    ram: existing?.specs?.ram || "",
    storage: existing?.specs?.storage || "",
    image: existing?.image || "",
    description: existing?.description || "",
    isFeatured: existing?.isFeatured ?? false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    toast.success(
      isEdit
        ? `Preview updated for "${form.name}" (API connects in a later phase)`
        : `Preview created for "${form.name}" (API connects in a later phase)`
    );
    navigate("/products");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEdit ? "Edit Product" : "New Product"}
        title={isEdit ? `Edit: ${existing?.name || id}` : "Add New Product"}
        description="Product creation and editing form layout (sample UI preview)."
        actions={
          <Link to="/products" className="btn-outline">
            <ArrowLeft size={16} />
            Back to Products
          </Link>
        }
      />

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 admin-card p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Dell XPS 15"
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Brand
              </label>
              <input
                type="text"
                name="brand"
                required
                value={form.brand}
                onChange={handleChange}
                placeholder="e.g. Dell"
                className="admin-input"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="admin-input"
              >
                <option value="laptop">Laptop</option>
                <option value="mobile">Mobile</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Price (INR)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                required
                value={form.price}
                onChange={handleChange}
                placeholder="134900"
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Stock Quantity
              </label>
              <input
                type="number"
                name="stock"
                min="0"
                required
                value={form.stock}
                onChange={handleChange}
                className="admin-input"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Processor
              </label>
              <input
                type="text"
                name="processor"
                value={form.processor}
                onChange={handleChange}
                placeholder="Intel Core i7"
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                RAM
              </label>
              <input
                type="text"
                name="ram"
                value={form.ram}
                onChange={handleChange}
                placeholder="16GB"
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Storage
              </label>
              <input
                type="text"
                name="storage"
                value={form.storage}
                onChange={handleChange}
                placeholder="512GB SSD"
                className="admin-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              required
              value={form.description}
              onChange={handleChange}
              placeholder="Write a clear technical overview..."
              className="admin-input"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="admin-card p-6 space-y-4">
            <h2 className="font-display font-semibold text-ink">
              Media & Visibility
            </h2>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Primary Image URL
              </label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://..."
                className="admin-input"
              />
            </div>

            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="w-full h-44 object-cover rounded-xl border border-border bg-surface-light"
              />
            )}

            <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer pt-1">
              <input
                type="checkbox"
                name="isFeatured"
                checked={form.isFeatured}
                onChange={handleChange}
                className="w-4 h-4 accent-[#D98A19]"
              />
              Feature on storefront homepage
            </label>

            <button type="submit" className="btn-primary w-full py-3 mt-2">
              <Save size={17} />
              {isEdit ? "Save Changes" : "Create Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
