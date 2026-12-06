export default function DashboardCard({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
}) {
  return (
    <div className="admin-card p-5 transition-colors duration-200 hover:border-accent/50">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
            {title}
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink truncate">
            {value}
          </p>
        </div>

        {Icon && (
          <div className="w-11 h-11 rounded-xl bg-surface-light border border-border flex items-center justify-center text-accent shrink-0">
            <Icon size={21} />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2 text-xs">
          {subtitle && <span className="text-ink-muted truncate">{subtitle}</span>}
          {trend && (
            <span
              className={`font-mono font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                trendPositive
                  ? "bg-success/10 text-success"
                  : "bg-danger/10 text-danger"
              }`}
            >
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
