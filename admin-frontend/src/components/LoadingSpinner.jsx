export default function LoadingSpinner({ size = "md", label = "" }) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-7 h-7 border-2",
    lg: "w-10 h-10 border-[3px]",
  };

  return (
    <div className="inline-flex items-center gap-3">
      <span
        role="status"
        aria-label={label || "Loading"}
        className={`${sizes[size] || sizes.md} rounded-full border-border border-t-accent animate-spin`}
      />
      {label && <span className="text-sm font-medium text-ink-muted">{label}</span>}
    </div>
  );
}
