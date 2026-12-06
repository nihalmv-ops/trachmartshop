import { useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const [settings, setSettings] = useState({
    storeName: "TechNest",
    supportEmail: "hello@technest.example",
    currency: "INR",
    lowStockThreshold: "5",
    maintenanceMode: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSave(e) {
    e.preventDefault();
    toast.success("Settings saved in UI preview (API connects in later phase)");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Manage store defaults and admin console preferences (sample UI)."
      />

      <form onSubmit={handleSave} className="admin-card p-6 max-w-2xl space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Store Name
            </label>
            <input
              type="text"
              name="storeName"
              value={settings.storeName}
              onChange={handleChange}
              className="admin-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Support Email
            </label>
            <input
              type="email"
              name="supportEmail"
              value={settings.supportEmail}
              onChange={handleChange}
              className="admin-input"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Default Currency
            </label>
            <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className="admin-input"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Low-Stock Alert Threshold
            </label>
            <input
              type="number"
              min="1"
              name="lowStockThreshold"
              value={settings.lowStockThreshold}
              onChange={handleChange}
              className="admin-input"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
          <input
            type="checkbox"
            name="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={handleChange}
            className="w-4 h-4 accent-[#D98A19]"
          />
          Enable storefront maintenance notice
        </label>

        <button type="submit" className="btn-primary">
          <Save size={17} />
          Save Settings
        </button>
      </form>
    </div>
  );
}
