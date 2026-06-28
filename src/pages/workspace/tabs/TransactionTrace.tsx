import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { TraceGraph } from "@/components/workspace/TraceGraph";
import { naira, formatDate } from "@/lib/format";
import type { AnalysisReport } from "@/types";

const selectClass =
  "h-9 rounded-sm border border-border bg-white px-2 text-sm text-text-primary focus:border-brand-primary";

export function TransactionTrace({ report }: { report: AnalysisReport }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [direction, setDirection] = useState<"all" | "Credit" | "Debit">("all");

  const selectedNode = report.traceNodes.find((n) => n.id === selectedId);

  // Transactions linked to the selected entity (matched by counterparty name).
  const entityTxns = useMemo(() => {
    if (!selectedNode) return [];
    const label = selectedNode.label.toLowerCase();
    const q = query.trim().toLowerCase();
    return report.transactions.filter((t) => {
      const cp = t.counterparty.toLowerCase();
      if (!(cp.includes(label) || label.includes(cp))) return false;
      if (q && !`${t.description} ${t.counterparty}`.toLowerCase().includes(q))
        return false;
      if (direction !== "all" && t.type !== direction) return false;
      if (minAmount && t.amount < Number(minAmount)) return false;
      if (maxAmount && t.amount > Number(maxAmount)) return false;
      return true;
    });
  }, [selectedNode, report.transactions, query, direction, minAmount, maxAmount]);

  const summary = report.traceSummary;

  return (
    <div className="flex flex-col gap-6">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, account, description..."
            aria-label="Search transactions"
            className="h-9 w-72 rounded-sm border border-border bg-white pl-9 pr-3 text-sm focus:border-brand-primary"
          />
        </div>
        <input
          type="number"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
          placeholder="Min ₦"
          aria-label="Minimum amount"
          className={`${selectClass} w-28`}
        />
        <input
          type="number"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
          placeholder="Max ₦"
          aria-label="Maximum amount"
          className={`${selectClass} w-28`}
        />
        <select
          value={direction}
          onChange={(e) =>
            setDirection(e.target.value as "all" | "Credit" | "Debit")
          }
          aria-label="Direction"
          className={selectClass}
        >
          <option value="all">All directions</option>
          <option value="Credit">Inbound</option>
          <option value="Debit">Outbound</option>
        </select>
      </div>

      {/* Graph */}
      <section className="rounded-md border border-border bg-white p-5 shadow-card">
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Money flow map
        </h2>
        <TraceGraph
          nodes={report.traceNodes}
          edges={report.traceEdges}
          selectedId={selectedId}
          onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
        />
      </section>

      <div className="grid gap-6 2xl:grid-cols-[2fr_3fr]">
        {/* Trace summary */}
        <section className="rounded-md border border-border bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-md font-bold text-text-primary">
            Trace summary
          </h2>
          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">
                Total unique counterparties
              </dt>
              <dd className="font-data font-medium text-text-primary">
                {summary.uniqueCounterparties}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">
                Circular transfers (flagged)
              </dt>
              <dd className="font-data font-medium text-destructive">
                {summary.circularTransfers}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">
                Estimated normalised income
              </dt>
              <dd className="font-data font-medium text-text-primary">
                {naira(summary.normalisedIncome)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">Hidden obligations</dt>
              <dd className="font-data font-medium text-warning">
                {summary.hiddenObligations}
              </dd>
            </div>
          </dl>
        </section>

        {/* Selected entity transactions */}
        <section className="rounded-md border border-border bg-white p-5 shadow-card">
          <h2 className="mb-1 font-display text-md font-bold text-text-primary">
            {selectedNode
              ? `Transactions with ${selectedNode.label}`
              : "Entity transactions"}
          </h2>
          {!selectedNode ? (
            <p className="text-sm text-text-secondary">
              Select a node in the map to see all transactions with that entity.
            </p>
          ) : entityTxns.length === 0 ? (
            <p className="text-sm text-text-secondary">
              No transactions match the current filters for this entity.
            </p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2">
              {entityTxns.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between gap-3 rounded-sm border border-border px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm text-text-primary">
                      {t.description}
                    </p>
                    <p className="font-data text-xs text-text-secondary">
                      {t.id} · {formatDate(t.date)}
                    </p>
                  </div>
                  <span
                    className="font-data text-sm font-medium"
                    style={{
                      color:
                        t.type === "Credit"
                          ? "var(--success)"
                          : "var(--text-primary)",
                    }}
                  >
                    {t.type === "Credit" ? "+" : "-"}
                    {naira(t.amount)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
