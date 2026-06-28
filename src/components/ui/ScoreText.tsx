import { scoreColor } from "@/lib/format";
import type { RiskLevel } from "@/types";

/** Colour-coded Idanimo score value, or a dash when not yet analysed. */
export function ScoreText({ score }: { score: number | null }) {
  if (score === null) {
    return <span className="text-sm text-text-secondary">-</span>;
  }
  return (
    <span
      className="font-data text-sm font-medium"
      style={{ color: scoreColor(score) }}
    >
      {score}
    </span>
  );
}

const RISK_COLOR: Record<RiskLevel, string> = {
  High: "var(--destructive)",
  Medium: "var(--warning)",
  Low: "var(--success)",
  Pending: "var(--text-secondary)",
};

/** Coloured dot + label for borrower risk level (never colour alone). */
export function RiskIndicator({ level }: { level: RiskLevel }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-text-primary">
      <span
        className="h-2 w-2 flex-shrink-0 rounded-full"
        style={{ backgroundColor: RISK_COLOR[level] }}
        aria-hidden="true"
      />
      {level}
    </span>
  );
}
