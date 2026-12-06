import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Boxes,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAdminAuth } from "../context/AdminAuthContext";

const SIDEBAR_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/categories", label: "Categories", icon: FolderTree },
  { to: "/orders", label: "Orders", icon: ShoppingBag },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    onClose?.();
    navigate("/login", { replace: true });
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-charcoal text-[#FFF9F0] flex flex-col border-r border-[#36373B] transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#36373B] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center text-white">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-display font-bold text-base leading-none text-[#FFF9F0]">
                TechNest
              </p>
              <p className="text-[11px] font-mono text-gold mt-1">
                ADMIN PORTAL
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-[#B8B0A0] hover:text-white hover:bg-[#323438] transition"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-accent text-white shadow-sm"
                    : "text-[#D4CCC0] hover:bg-[#323438] hover:text-gold"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Admin Summary + Logout */}
        <div className="p-4 border-t border-[#36373B] shrink-0">
          <div className="px-3 py-2.5 rounded-xl bg-[#313236] mb-3">
            <p className="text-xs font-semibold text-[#FFF9F0] truncate">
              {admin?.name || "TechNest Admin"}
            </p>
            <p className="text-[11px] text-[#B8B0A0] truncate">
              {admin?.email || "admin@technest.example"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#45474D] py-2.5 text-sm font-medium text-[#FFF9F0] hover:bg-danger hover:border-danger transition-colors"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
