export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-mono uppercase tracking-[2.5px] text-accent font-semibold">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm text-ink-muted max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
