import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { ScoringBar } from "@/components/ui/ScoringBar";
import { RiskFlag } from "@/components/ui/RiskFlag";
import { Drawer } from "@/components/ui/Drawer";
import { InfoTooltip } from "@/components/ui/InfoTooltip";
import {
  naira,
  formatDate,
  confidenceColor,
} from "@/lib/format";
import type { AnalysisReport, RiskFlagItem } from "@/types";

function ScoreCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-md border border-border bg-white p-5 shadow-card">
      <p className="mb-2 self-start text-sm font-medium text-text-primary">
        {title}
      </p>
      <div className="flex flex-1 flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}

export function ExecutiveSummary({ report }: { report: AnalysisReport }) {
  const [expanded, setExpanded] = useState(false);
  const [activeFlag, setActiveFlag] = useState<RiskFlagItem | null>(null);
  const { scores, keyMetrics } = report;

  const metrics = [
    { label: "Avg Monthly Income", value: naira(keyMetrics.avgMonthlyIncome) },
    { label: "Avg Monthly Spend", value: naira(keyMetrics.avgMonthlySpend) },
    { label: "Closing Balance", value: naira(keyMetrics.closingBalance) },
    { label: "Debt Service Ratio", value: `${keyMetrics.debtServiceRatio}%` },
    { label: "Savings Rate", value: `${keyMetrics.savingsRate}%` },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Score row */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <ScoreCard title="Idanimo Score">
          <ScoreGauge
            score={scores.idanimo}
            max={850}
            label={scores.idanimoLabel}
          />
        </ScoreCard>

        <ScoreCard title="Credit Bureau Score">
          {scores.bureau !== null ? (
            <>
              <ScoreGauge score={scores.bureau} max={850} />
              <span className="mt-1 text-xs text-text-secondary">
                {scores.bureauSource}
              </span>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <span className="font-display text-lg text-text-secondary">
                Not available
              </span>
              <span className="mt-1 text-xs text-text-secondary">
                {scores.bureauSource}
              </span>
            </div>
          )}
        </ScoreCard>

        <ScoreCard title="Affordability Score">
          <div className="flex flex-col items-center justify-center py-4 text-center">
            <span className="font-display text-2xl font-bold text-text-primary">
              {naira(scores.affordabilityMonthly)}
            </span>
            <span className="mt-1 text-xs text-text-secondary">
              Estimated monthly repayment capacity
            </span>
          </div>
        </ScoreCard>

        <ScoreCard title="Confidence Score">
          <div className="flex flex-col items-center justify-center py-4 text-center">
            <span
              className="font-display text-2xl font-bold"
              style={{ color: confidenceColor(scores.confidence) }}
            >
              {scores.confidence}%
            </span>
            <span className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
              Analysis confidence
              <InfoTooltip content="Confidence reflects how complete and consistent the submitted data is. More statements and verified income raise this score." />
            </span>
          </div>
        </ScoreCard>
      </div>

      {/* Idanimo Insight panel */}
      <section className="rounded-md border border-l-4 border-border border-l-brand-primary bg-white p-5 shadow-card">
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Idanimo Insight
        </h2>
        <ul className="flex flex-col gap-2">
          {report.insight.map((point, i) => (
            <li key={i} className="flex gap-2 text-sm text-text-primary">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
              {point}
            </li>
          ))}
          {expanded &&
            report.insightExtra.map((point, i) => (
              <li
                key={`x-${i}`}
                className="flex gap-2 text-sm text-text-primary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                {point}
              </li>
            ))}
        </ul>
        {report.insightExtra.length > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-primary hover:underline"
          >
            {expanded ? "Show less" : "Expand full insight"}
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}
      </section>

      {/* Key metrics strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-md border border-border bg-white p-4 shadow-card"
          >
            <p className="font-data text-md font-medium text-text-primary">
              {m.value}
            </p>
            <p className="mt-1 text-xs text-text-secondary">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Scoring dimensions */}
      <section className="rounded-md border border-border bg-white p-5 shadow-card">
        <h2 className="mb-2 font-display text-md font-bold text-text-primary">
          Scoring dimensions
        </h2>
        <div className="divide-y divide-border">
          {report.dimensions.map((d) => (
            <ScoringBar
              key={d.label}
              label={d.label}
              score={d.score}
              interpretation={d.interpretation}
            />
          ))}
        </div>
      </section>

      {/* Behavioural risk flags */}
      <section className="rounded-md border border-border bg-white p-5 shadow-card">
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Behavioural risk flags
        </h2>
        <div className="flex flex-wrap gap-2">
          {report.riskFlags.map((flag) => (
            <RiskFlag
              key={flag.id}
              label={flag.label}
              severity={flag.severity}
              onClick={() => setActiveFlag(flag)}
            />
          ))}
        </div>
      </section>

      {/* Flag detail drawer */}
      <Drawer
        open={activeFlag !== null}
        onOpenChange={(o) => !o && setActiveFlag(null)}
        title={activeFlag?.label ?? ""}
      >
        {activeFlag && (
          <div className="flex flex-col gap-5">
            <RiskFlag label={activeFlag.label} severity={activeFlag.severity} />

            <div>
              <h3 className="mb-1 text-sm font-medium text-text-primary">
                What this means
              </h3>
              <p className="text-sm text-text-secondary">
                {activeFlag.explanation}
              </p>
            </div>

            <div>
              <h3 className="mb-1 text-sm font-medium text-text-primary">
                Recommendation
              </h3>
              <p className="text-sm text-text-secondary">
                {activeFlag.recommendation}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-medium text-text-primary">
                Triggering transactions
              </h3>
              <div className="flex flex-col gap-2">
                {activeFlag.triggeringTransactionIds.map((id) => {
                  const trx = report.transactions.find((t) => t.id === id);
                  if (!trx) return null;
                  return (
                    <div
                      key={id}
                      className="rounded-md border border-border p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-data text-xs text-text-secondary">
                          {trx.id}
                        </span>
                        <span className="text-xs text-text-secondary">
                          {formatDate(trx.date)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-text-primary">
                        {trx.description}
                      </p>
                      <p className="mt-0.5 font-data text-sm font-medium text-text-primary">
                        {naira(trx.amount)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
