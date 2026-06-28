import { Check } from "lucide-react";

interface StepWizardProps {
  steps: string[];
  /** Zero-based index of the active step. */
  currentStep: number;
}

export function StepWizard({ steps, currentStep }: StepWizardProps) {
  return (
    <ol className="flex items-center" aria-label="Progress">
      {steps.map((label, i) => {
        const isComplete = i < currentStep;
        const isCurrent = i === currentStep;
        const isLast = i === steps.length - 1;

        return (
          <li
            key={label}
            className={`flex items-center ${isLast ? "" : "flex-1"}`}
            aria-current={isCurrent ? "step" : undefined}
          >
            <div className="flex flex-shrink-0 items-center gap-2.5">
              <span
                className={[
                  "flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium transition-colors",
                  isComplete
                    ? "border-brand-primary bg-brand-primary text-text-inverse"
                    : isCurrent
                      ? "border-brand-primary bg-white text-brand-primary"
                      : "border-border bg-white text-text-secondary",
                ].join(" ")}
              >
                {isComplete ? <Check size={16} aria-hidden="true" /> : i + 1}
              </span>
              <span
                className={`hidden text-sm md:inline ${
                  isCurrent || isComplete
                    ? "font-medium text-text-primary"
                    : "text-text-secondary"
                }`}
              >
                {label}
              </span>
            </div>
            {!isLast && (
              <span
                className="mx-3 h-px flex-1"
                style={{
                  backgroundColor: isComplete
                    ? "var(--brand-primary)"
                    : "var(--border)",
                }}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
