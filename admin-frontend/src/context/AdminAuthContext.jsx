import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import { ADMIN_TOKEN_KEY } from "../api/axiosInstance";

const AdminAuthContext = createContext(null);

/**
 * Phase 7 Architecture Preparation:
 * AUTH_ENFORCED is set to false during Phase 7 UI scaffolding so all admin
 * routes can be previewed with sample data before real API integration.
 * In Phase 8, flip AUTH_ENFORCED to true and wire /api/auth/login & /api/auth/me.
 */
export const AUTH_ENFORCED = false;

const PREVIEW_ADMIN = {
  _id: "preview-admin-01",
  name: "TechNest Admin",
  email: "admin@technest.example",
  role: "admin",
  isActive: true,
};

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(AUTH_ENFORCED ? null : PREVIEW_ADMIN);
  const [loading] = useState(false);

  const login = useCallback(async (email) => {
    const trimmedEmail = (email || "").trim().toLowerCase();
    setAdmin({
      ...PREVIEW_ADMIN,
      email: trimmedEmail || PREVIEW_ADMIN.email,
    });
    toast.success("Entered Admin Dashboard (Phase 7 UI Preview)");
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    if (AUTH_ENFORCED) {
      setAdmin(null);
    }
    toast.success("Logged out from Admin Console");
  }, []);

  const value = useMemo(
    () => ({
      admin,
      loading,
      authEnforced: AUTH_ENFORCED,
      isAuthenticated: !AUTH_ENFORCED || Boolean(admin && admin.role === "admin"),
      login,
      logout,
    }),
    [admin, loading, login, logout]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return ctx;
}
