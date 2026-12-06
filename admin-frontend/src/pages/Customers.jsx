import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { SAMPLE_CUSTOMERS, formatINR } from "../data/sampleData";

export default function Customers() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_CUSTOMERS.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Accounts"
        title="Customers"
        description="Registered customer directory and order activity (sample data)."
      />

      <div className="admin-card p-4">
        <div className="relative max-w-md">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers by name or email..."
            className="admin-input pl-10"
          />
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-ink-muted text-xs uppercase font-mono">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Orders</th>
                <th className="px-5 py-3.5">Total Spent</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((cust) => (
                <tr
                  key={cust.id}
                  className="hover:bg-surface-light/60 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-ink">{cust.name}</p>
                    <p className="text-xs text-ink-muted">{cust.email}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {cust.phone}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-ink">{cust.orders}</td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {formatINR(cust.spent)}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                    {cust.joined}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        cust.isActive
                          ? "bg-success/10 text-success"
                          : "bg-danger/10 text-danger"
                      }`}
                    >
                      {cust.isActive ? "Active" : "Inactive"}
                    </span>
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
