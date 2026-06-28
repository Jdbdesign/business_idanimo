import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  trend?: number; // percentage
  trendDirection?: "up" | "down";
}

export function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
  trendDirection = "up",
}: MetricCardProps) {
  const isUp = trendDirection === "up";
  const TrendIcon = isUp ? ArrowUpRight : ArrowDownRight;
  const trendColor = isUp ? "var(--success)" : "var(--destructive)";

  return (
    <div className="rounded-md border border-border bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
          <Icon size={18} aria-hidden="true" />
        </span>
        {typeof trend === "number" && (
          <span
            className="inline-flex items-center gap-0.5 text-sm font-medium"
            style={{ color: trendColor }}
          >
            <TrendIcon size={14} aria-hidden="true" />
            {trend}%
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-bold leading-none text-text-primary">
        {value}
      </p>
      <p className="mt-2 text-sm text-text-secondary">{label}</p>
      {typeof trend === "number" && (
        <p className="mt-0.5 text-xs text-text-secondary">vs last 30 days</p>
      )}
    </div>
  );
}
