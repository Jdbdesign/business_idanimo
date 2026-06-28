import { Check } from "lucide-react";
import type { KycStep } from "@/types";

export function KycTracker({ steps }: { steps: KycStep[] }) {
  return (
    <ol className="flex flex-col gap-0">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const done = step.status === "complete";
        const current = step.status === "current";
        return (
          <li key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={[
                  "flex h-6 w-6 items-center justify-center rounded-full border text-xs font-medium",
                  done
                    ? "border-brand-primary bg-brand-primary text-text-inverse"
                    : current
                      ? "border-brand-accent bg-brand-accent-soft text-[#8a5a00]"
                      : "border-border bg-white text-text-secondary",
                ].join(" ")}
              >
                {done ? <Check size={13} aria-hidden="true" /> : i + 1}
              </span>
              {!isLast && (
                <span
                  className="my-0.5 w-px flex-1"
                  style={{
                    backgroundColor: done
                      ? "var(--brand-primary)"
                      : "var(--border)",
                  }}
                />
              )}
            </div>
            <span
              className={`pb-4 text-sm ${
                done || current
                  ? "font-medium text-text-primary"
                  : "text-text-secondary"
              }`}
            >
              {step.label}
              {current && (
                <span className="ml-2 text-xs font-normal text-brand-accent">
                  In progress
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
