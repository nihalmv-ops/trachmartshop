import { Navigate, Outlet } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";
import LoadingSpinner from "./LoadingSpinner";

/**
 * Prepared admin-only route guard for JWT + role === "admin" protection.
 * Enforces redirect to /login once real authentication is enabled in Phase 8.
 */
export default function AdminProtectedRoute() {
  const { admin, isAuthenticated, authEnforced, loading } = useAdminAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center">
        <div className="admin-card px-6 py-4">
          <LoadingSpinner size="md" label="Verifying admin session..." />
        </div>
      </div>
    );
  }

  if (authEnforced && (!isAuthenticated || admin?.role !== "admin")) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
