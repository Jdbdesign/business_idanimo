interface ScoreGaugeProps {
  score: number;
  max?: number;
  label?: string;
  /** Smaller variant for tight layouts. */
  size?: "md" | "lg";
}

// Colour bands match the Idanimo scale (300/500/650 of 850) expressed as
// fractions so the gauge also works for the bureau score (same 0-850 scale).
function bandColor(fraction: number): string {
  if (fraction <= 0.353) return "var(--score-red)";
  if (fraction <= 0.588) return "var(--score-orange)";
  if (fraction <= 0.765) return "var(--score-yellow)";
  return "var(--score-green)";
}

export function ScoreGauge({
  score,
  max = 850,
  label,
  size = "lg",
}: ScoreGaugeProps) {
  const fraction = Math.max(0, Math.min(1, score / max));
  const color = bandColor(fraction);
  // Arc uses the vibrant band colour; the label is text, so the green band
  // swaps to the AA-safe --success shade.
  const labelColor =
    color === "var(--score-green)" ? "var(--success)" : color;

  const dims = size === "lg" ? { w: 200, stroke: 16 } : { w: 150, stroke: 12 };
  const w = dims.w;
  const r = (w - dims.stroke) / 2;
  const cx = w / 2;
  const cy = w / 2;
  const h = cy + dims.stroke; // semicircle height + stroke breathing room

  // Semicircle arc, left to right along the top.
  const arc = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const len = Math.PI * r;

  return (
    <div
      className="flex flex-col items-center"
      role="img"
      aria-label={`${label ?? "Score"}: ${score} out of ${max}`}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <path
          d={arc}
          fill="none"
          stroke="var(--border)"
          strokeWidth={dims.stroke}
          strokeLinecap="round"
        />
        <path
          d={arc}
          fill="none"
          stroke={color}
          strokeWidth={dims.stroke}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - fraction)}
          className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-700"
          style={{ transitionTimingFunction: "var(--ease-out)" }}
        />
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          className="font-display font-bold"
          style={{
            fontSize: size === "lg" ? 36 : 28,
            fill: "var(--text-primary)",
          }}
        >
          {score}
        </text>
        <text
          x={cx}
          y={cy + (size === "lg" ? 18 : 14)}
          textAnchor="middle"
          className="font-sans"
          style={{ fontSize: 12, fill: "var(--text-secondary)" }}
        >
          out of {max}
        </text>
      </svg>
      {label && (
        <span
          className="-mt-1 text-sm font-medium"
          style={{ color: labelColor }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
