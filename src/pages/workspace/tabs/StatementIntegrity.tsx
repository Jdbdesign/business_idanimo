import { useState } from "react";
import { Check, X, AlertTriangle, FileText } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format";
import type { AnalysisReport, StatementIntegrity as Statement } from "@/types";

function integrityColor(score: number): string {
  if (score < 50) return "var(--destructive)";
  if (score <= 70) return "var(--warning)";
  return "var(--success)";
}

const RISK_COLOR: Record<Statement["riskLevel"], string> = {
  Low: "var(--success)",
  Medium: "var(--warning)",
  High: "var(--destructive)",
  Critical: "var(--destructive)",
};

function IntegrityCard({ statement }: { statement: Statement }) {
  const [findingsOpen, setFindingsOpen] = useState(false);
  const color = integrityColor(statement.integrityScore);
  const hasFindings = statement.findings.length > 0;

  return (
    <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
      {/* Warning banner */}
      {hasFindings && (
        <div className="flex items-center justify-between gap-3 bg-brand-accent-soft px-5 py-2.5">
          <span className="flex items-center gap-2 text-sm font-medium text-[#8a5a00]">
            <AlertTriangle size={15} aria-hidden="true" />
            Potential anomalies detected
          </span>
          <Button variant="outline" size="sm" onClick={() => setFindingsOpen(true)}>
            View Findings
          </Button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
          <FileText size={17} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-text-primary">
            {statement.bank} · {statement.period}
          </p>
          <p className="font-data text-xs text-text-secondary">
            {statement.fileName} · uploaded {formatDate(statement.uploadedAt)}
          </p>
        </div>
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[auto_1fr]">
        {/* Score + risk */}
        <div className="flex flex-row gap-5 md:flex-col md:items-center">
          <div
            className="flex h-20 w-20 flex-col items-center justify-center rounded-md"
            style={{ backgroundColor: `color-mix(in srgb, ${color} 12%, white)` }}
          >
            <span
              className="font-display text-2xl font-bold leading-none"
              style={{ color }}
            >
              {statement.integrityScore}
            </span>
            <span className="mt-0.5 text-xs text-text-secondary">/ 100</span>
          </div>
          <div className="flex flex-col justify-center md:items-center">
            <span className="text-xs text-text-secondary">Risk level</span>
            <span
              className="mt-1 rounded-sm px-2 py-0.5 text-sm font-medium"
              style={{
                color: RISK_COLOR[statement.riskLevel],
                backgroundColor: `color-mix(in srgb, ${RISK_COLOR[statement.riskLevel]} 12%, white)`,
              }}
            >
              {statement.riskLevel}
            </span>
          </div>
        </div>

        {/* Checks + notes */}
        <div>
          <h3 className="mb-2 text-sm font-medium text-text-primary">
            Checks performed
          </h3>
          <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {statement.checks.map((c) => (
              <li
                key={c.label}
                className="flex items-center gap-2 text-sm text-text-primary"
              >
                {c.passed ? (
                  <Check size={15} style={{ color: "var(--success)" }} aria-hidden="true" />
                ) : (
                  <X size={15} style={{ color: "var(--destructive)" }} aria-hidden="true" />
                )}
                {c.label}
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-3">
            <h3 className="mb-1 text-sm font-medium text-text-primary">
              Investigation notes
            </h3>
            <p className="text-sm text-text-secondary">{statement.notes}</p>
          </div>
        </div>
      </div>

      {/* Findings modal */}
      <Modal
        open={findingsOpen}
        onOpenChange={setFindingsOpen}
        title={`Findings · ${statement.bank} ${statement.period}`}
        footer={
          <Button onClick={() => setFindingsOpen(false)}>Close</Button>
        }
      >
        <ul className="flex flex-col gap-3">
          {statement.findings.map((f, i) => (
            <li
              key={i}
              className="flex gap-2.5 rounded-md border border-border bg-bg-subtle/50 p-3 text-sm text-text-primary"
            >
              <AlertTriangle
                size={16}
                className="mt-0.5 flex-shrink-0 text-warning"
                aria-hidden="true"
              />
              {f}
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}

export function StatementIntegrity({ report }: { report: AnalysisReport }) {
  return (
    <div className="flex flex-col gap-5">
      {report.statements.map((s) => (
        <IntegrityCard key={s.id} statement={s} />
      ))}
    </div>
  );
}
