import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Mail, Lock, LogIn } from "lucide-react";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function AdminLogin() {
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@technest.example");
  const [password, setPassword] = useState("••••••••••••");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    const ok = await login(email, password);
    setSubmitting(false);
    if (ok) {
      navigate("/dashboard", { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-charcoal text-gold flex items-center justify-center shadow-card">
            <ShieldCheck size={28} />
          </div>
          <p className="mt-4 text-xs font-mono uppercase tracking-[3px] text-accent font-semibold">
            TechNest Admin Portal
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink">
            Administrator Sign In
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            UI layout preview — JWT authentication connects in the next phase.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="admin-card p-6 sm:p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">
              Admin Email
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@technest.example"
                className="admin-input pl-11"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-2">
              Password
            </label>
            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="admin-input pl-11"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3 disabled:opacity-50"
          >
            <LogIn size={18} />
            {submitting ? "Opening Console..." : "Sign In to Console"}
          </button>

          <p className="text-center text-xs text-ink-muted">
            Restricted to accounts with <span className="font-mono text-ink">role: admin</span>.
          </p>
        </form>
      </div>
    </div>
  );
}
