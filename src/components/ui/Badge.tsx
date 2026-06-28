import type { BadgeVariant } from "@/types";

// Each variant maps a label tone to a base colour. Soft background is derived
// from the base via color-mix so we never hardcode a second hex.
const VARIANTS: Record<
  BadgeVariant,
  { color: string; label: string; pulse?: boolean }
> = {
  complete: { color: "var(--success)", label: "Complete" },
  running: { color: "var(--brand-accent)", label: "Running", pulse: true },
  pending: { color: "var(--text-secondary)", label: "Pending" },
  failed: { color: "var(--destructive)", label: "Failed" },
  invited: { color: "var(--text-secondary)", label: "Invited" },
  registered: { color: "var(--info)", label: "Registered" },
  kyc: { color: "var(--brand-accent)", label: "KYC In Progress" },
  documents: { color: "var(--warning)", label: "Documents Pending" },
  analysis: { color: "var(--brand-accent)", label: "Analysis Running", pulse: true },
  "high-risk": { color: "var(--destructive)", label: "High" },
  "medium-risk": { color: "var(--warning)", label: "Medium" },
  "low-risk": { color: "var(--success)", label: "Low" },
};

interface BadgeProps {
  variant: BadgeVariant;
  /** Override the default label text. */
  children?: React.ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  const config = VARIANTS[variant];
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-medium"
      style={{
        color: config.color,
        backgroundColor: `color-mix(in srgb, ${config.color} 13%, white)`,
      }}
    >
      {config.pulse && (
        <span
          className="h-1.5 w-1.5 flex-shrink-0 rounded-full motion-safe:animate-pulse-soft"
          style={{ backgroundColor: config.color }}
          aria-hidden="true"
        />
      )}
      {children ?? config.label}
    </span>
  );
}
