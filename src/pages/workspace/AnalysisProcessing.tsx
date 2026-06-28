import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ScanLine } from "lucide-react";
import { useAppData } from "@/store/AppData";
import { usePageTitle } from "@/components/shell/AppShell";

const STEPS = [
  "Parsing transaction data...",
  "Classifying transactions...",
  "Running income verification...",
  "Calculating Idanimo Score...",
  "Detecting behavioural patterns...",
  "Running statement integrity checks...",
  "Generating recommendations...",
  "Building your report...",
];

const DURATION = 8000; // ~8 seconds for the demo

export function AnalysisProcessing() {
  const { borrowerId } = useParams();
  const navigate = useNavigate();
  const { borrowers } = useAppData();
  const borrower = borrowers.find((b) => b.id === borrowerId);
  const [progress, setProgress] = useState(0);
  usePageTitle("Running Analysis");

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / DURATION) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        // Auto-redirect once complete (T119).
        setTimeout(() => {
          navigate(
            borrower?.reportId
              ? `/borrowers/${borrowerId}/workspace`
              : `/borrowers/${borrowerId}`,
          );
        }, 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [borrowerId]);

  const stepIndex = Math.min(
    STEPS.length - 1,
    Math.floor((progress / 100) * STEPS.length),
  );

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-bg-subtle p-8">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
          <ScanLine
            size={34}
            className="motion-safe:animate-pulse-soft"
            aria-hidden="true"
          />
        </span>

        <p className="mt-6 font-display text-3xl font-bold text-text-primary">
          {Math.round(progress)}%
        </p>
        <p
          className="mt-2 text-sm text-text-secondary"
          aria-live="polite"
        >
          {STEPS[stepIndex]}
        </p>

        {/* Progress bar */}
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-brand-primary transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-6 font-display text-lg font-bold text-text-primary">
          Analysing {borrower?.name ?? "borrower"}
        </p>
        <p className="mt-1 text-sm text-text-secondary">
          This usually takes under a minute. You can keep working and we'll
          notify you when it's ready.
        </p>
      </div>
    </div>
  );
}
