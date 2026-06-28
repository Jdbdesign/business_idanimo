import { useState } from "react";
import { CheckCircle2, XCircle, ChevronDown } from "lucide-react";
import type { AnalysisReport, GateSeverity } from "@/types";

const SEVERITY_COLOR: Record<GateSeverity | "-", string> = {
  High: "var(--destructive)",
  Medium: "var(--warning)",
  Low: "var(--brand-accent)",
  "-": "var(--text-secondary)",
};

function EvidenceAccordion({
  title,
  items,
  defaultOpen,
}: {
  title: string;
  items: string[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  return (
    <div className="overflow-hidden rounded-md border border-border bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-text-primary hover:bg-bg-subtle/60"
      >
        {title}
        <ChevronDown
          size={16}
          className={`text-text-secondary transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul className="flex flex-col gap-2 border-t border-border px-4 py-3">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-text-primary">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AIRecommendation({ report }: { report: AnalysisReport }) {
  const rec = report.recommendation;

  return (
    <div className="flex flex-col gap-6">
      {/* Recommendation card */}
      <section className="overflow-hidden rounded-md border border-border bg-white shadow-card">
        <div className="flex items-center justify-between gap-4 bg-brand-primary px-6 py-4 text-text-inverse">
          <div>
            <p className="text-xs uppercase tracking-wide text-white/70">
              Recommendation
            </p>
            <h2 className="font-display text-xl font-bold">{rec.decision}</h2>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold">{rec.confidence}%</p>
            <p className="text-xs text-white/70">confidence</p>
          </div>
        </div>
        <div className="px-6 py-5">
          <h3 className="mb-3 text-sm font-medium text-text-primary">
            Reasoning
          </h3>
          <ul className="flex flex-col gap-2">
            {rec.reasoning.map((point, i) => (
              <li key={i} className="flex gap-2 text-sm text-text-primary">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Risk gates evaluation */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Risk gates evaluation
        </h2>
        <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
                <th className="px-4 py-3 text-left font-medium">Gate</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">
                  Triggered Value
                </th>
                <th className="px-4 py-3 text-right font-medium">Threshold</th>
                <th className="px-4 py-3 text-left font-medium">Severity</th>
              </tr>
            </thead>
            <tbody>
              {rec.gates.map((gate) => (
                <tr
                  key={gate.gate}
                  className="border-b border-border last:border-0"
                  style={{
                    backgroundColor: gate.triggered
                      ? "color-mix(in srgb, var(--destructive) 6%, white)"
                      : undefined,
                  }}
                >
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {gate.gate}
                  </td>
                  <td className="px-4 py-3">
                    {gate.triggered ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-destructive">
                        <XCircle size={15} aria-hidden="true" />
                        Triggered
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        Clear
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary">
                    {gate.triggeredValue}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-secondary">
                    {gate.threshold}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-sm font-medium"
                      style={{ color: SEVERITY_COLOR[gate.severity] }}
                    >
                      {gate.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Supporting evidence */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Supporting evidence
        </h2>
        <div className="flex flex-col gap-2.5">
          {rec.evidence.map((section, i) => (
            <EvidenceAccordion
              key={section.title}
              title={section.title}
              items={section.items}
              defaultOpen={i === 0}
            />
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <p className="text-sm italic text-text-secondary">
        This recommendation is advisory only. Final lending decisions are the
        sole responsibility of the institution.
      </p>
    </div>
  );
}
