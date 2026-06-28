import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  heading: string;
  subtext: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export function EmptyState({
  icon: Icon,
  heading,
  subtext,
  ctaLabel,
  onCta,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
        <Icon size={26} aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-text-primary">
        {heading}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-text-secondary">{subtext}</p>
      {ctaLabel && onCta && (
        <button
          type="button"
          onClick={onCta}
          className="mt-5 inline-flex items-center rounded-md bg-brand-primary px-4 py-2 text-sm font-medium text-text-inverse transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
