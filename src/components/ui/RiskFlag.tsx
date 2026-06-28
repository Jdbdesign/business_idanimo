import { AlertTriangle, AlertCircle, Info } from "lucide-react";

type Severity = "high" | "medium" | "low";

const SEVERITY: Record<
  Severity,
  { color: string; icon: typeof AlertTriangle }
> = {
  high: { color: "var(--destructive)", icon: AlertTriangle },
  medium: { color: "var(--warning)", icon: AlertCircle },
  low: { color: "var(--brand-accent)", icon: Info },
};

interface RiskFlagProps {
  label: string;
  severity: Severity;
  onClick?: () => void;
}

export function RiskFlag({ label, severity, onClick }: RiskFlagProps) {
  const config = SEVERITY[severity];
  const Icon = config.icon;

  const content = (
    <>
      <Icon size={14} aria-hidden="true" style={{ color: config.color }} />
      <span>{label}</span>
    </>
  );

  const baseStyle = {
    color: config.color,
    backgroundColor: `color-mix(in srgb, ${config.color} 12%, white)`,
    borderColor: `color-mix(in srgb, ${config.color} 30%, white)`,
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-sm font-medium transition-transform duration-150 hover:brightness-95 active:scale-[0.97]"
        style={baseStyle}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-sm font-medium"
      style={baseStyle}
    >
      {content}
    </span>
  );
}
