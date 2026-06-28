import { dimensionColor } from "@/lib/format";

interface ScoringBarProps {
  label: string;
  score: number;
  max?: number;
  interpretation?: string;
}

export function ScoringBar({
  label,
  score,
  max = 100,
  interpretation,
}: ScoringBarProps) {
  const pct = Math.max(0, Math.min(100, (score / max) * 100));
  const color = dimensionColor(pct);

  return (
    <div className="grid grid-cols-[1fr_auto_2fr_1.5fr] items-center gap-4 py-3">
      <span className="text-sm font-medium text-text-primary">{label}</span>
      <span className="font-data text-sm text-text-primary">
        {score}/{max}
      </span>
      <div
        className="h-2 overflow-hidden rounded-full bg-border"
        role="meter"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={`${label}: ${score} of ${max}`}
      >
        <div
          className="h-full rounded-full motion-safe:transition-[width] motion-safe:duration-700"
          style={{
            width: `${pct}%`,
            backgroundColor: color,
            transitionTimingFunction: "var(--ease-out)",
          }}
        />
      </div>
      <span className="text-sm text-text-secondary">{interpretation}</span>
    </div>
  );
}
