import { Menu, Search, Bell, Shield } from "lucide-react";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function Topbar({ onMenuClick }) {
  const { admin } = useAdminAuth();

  return (
    <header className="h-16 bg-surface border-b border-border px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl border border-border bg-surface-light text-ink hover:border-accent transition"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex items-center gap-2 bg-surface-light border border-border rounded-xl px-3.5 py-2 w-64 md:w-80">
          <Search size={16} className="text-ink-muted shrink-0" />
          <input
            type="search"
            placeholder="Quick search (UI preview)..."
            className="bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-xl bg-surface-light border border-border flex items-center justify-center text-ink hover:border-accent transition"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent" />
        </button>

        <div className="flex items-center gap-2.5 rounded-xl bg-surface-light border border-border px-3 py-1.5">
          <div className="w-7 h-7 rounded-lg bg-charcoal text-gold flex items-center justify-center">
            <Shield size={14} />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-ink leading-tight">
              {admin?.name || "TechNest Admin"}
            </p>
            <p className="text-[10px] font-mono uppercase text-accent">
              {admin?.role || "admin"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
