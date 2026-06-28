import { Fragment, useMemo, useState } from "react";
import { ChevronRight, Flag, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  naira,
  formatDate,
  formatDateTime,
  confidenceColor,
} from "@/lib/format";
import { downloadFile, toCsv } from "@/lib/download";
import type { AnalysisReport } from "@/types";

const selectClass =
  "h-9 rounded-sm border border-border bg-white px-2 text-sm text-text-primary focus:border-brand-primary";

export function ClassifiedTransactions({ report }: { report: AnalysisReport }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState<"All" | "Credit" | "Debit">("All");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(report.transactions.map((t) => t.category)))],
    [report.transactions],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return report.transactions.filter((t) => {
      if (q && !`${t.description} ${t.counterparty} ${t.id}`.toLowerCase().includes(q))
        return false;
      if (category !== "All" && t.category !== category) return false;
      if (type !== "All" && t.type !== type) return false;
      if (minAmount && t.amount < Number(minAmount)) return false;
      if (maxAmount && t.amount > Number(maxAmount)) return false;
      if (flaggedOnly && !t.flagged) return false;
      return true;
    });
  }, [report.transactions, query, category, type, minAmount, maxAmount, flaggedOnly]);

  function exportData(format: "csv" | "xls") {
    const headers = [
      { key: "date", label: "Date" },
      { key: "id", label: "TRX ID" },
      { key: "description", label: "Description" },
      { key: "counterparty", label: "Counterparty" },
      { key: "category", label: "Category" },
      { key: "subCategory", label: "Sub-category" },
      { key: "type", label: "Type" },
      { key: "amount", label: "Amount (NGN)" },
      { key: "balanceAfter", label: "Balance After (NGN)" },
      { key: "confidence", label: "Confidence" },
      { key: "status", label: "Status" },
      { key: "flagged", label: "Flagged" },
    ];
    const rows = filtered.map((t) => ({ ...t, flagged: t.flagged ? "Yes" : "No" }));
    if (format === "csv") {
      downloadFile(
        `${report.borrowerName}_transactions.csv`,
        toCsv(headers, rows),
        "text/csv",
      );
    } else {
      // Tab-separated content with an .xls extension opens cleanly in Excel.
      const tsv = [
        headers.map((h) => h.label).join("\t"),
        ...rows.map((r) =>
          headers.map((h) => String(r[h.key as keyof typeof r] ?? "")).join("\t"),
        ),
      ].join("\n");
      downloadFile(
        `${report.borrowerName}_transactions.xls`,
        tsv,
        "application/vnd.ms-excel",
      );
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filter + export bar */}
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
            placeholder="Search transactions..."
            aria-label="Search transactions"
            className="h-9 w-60 rounded-sm border border-border bg-white pl-9 pr-3 text-sm focus:border-brand-primary"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className={selectClass}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "All categories" : c}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "All" | "Credit" | "Debit")}
          aria-label="Filter by type"
          className={selectClass}
        >
          <option value="All">All types</option>
          <option value="Credit">Credit</option>
          <option value="Debit">Debit</option>
        </select>
        <input
          type="number"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
          placeholder="Min ₦"
          aria-label="Minimum amount"
          className={`${selectClass} w-24`}
        />
        <input
          type="number"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
          placeholder="Max ₦"
          aria-label="Maximum amount"
          className={`${selectClass} w-24`}
        />
        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <Toggle
            checked={flaggedOnly}
            onCheckedChange={setFlaggedOnly}
            label="Flagged only"
          />
          Flagged only
        </label>

        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm" onClick={() => exportData("csv")}>
            <Download size={15} aria-hidden="true" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportData("xls")}>
            <Download size={15} aria-hidden="true" />
            Export Excel
          </Button>
        </div>
      </div>

      <p className="text-sm text-text-secondary">
        Showing {filtered.length} of {report.transactions.length} transactions
      </p>

      {/* Table */}
      <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
                <th className="px-3 py-3 text-left font-medium">Date</th>
                <th className="px-3 py-3 text-left font-medium">TRX ID</th>
                <th className="px-3 py-3 text-left font-medium">Description</th>
                <th className="px-3 py-3 text-left font-medium">Counterparty</th>
                <th className="px-3 py-3 text-left font-medium">Category</th>
                <th className="px-3 py-3 text-left font-medium">Type</th>
                <th className="px-3 py-3 text-right font-medium">Amount</th>
                <th className="px-3 py-3 text-right font-medium">Balance</th>
                <th className="px-3 py-3 text-right font-medium">Conf.</th>
                <th className="px-3 py-3 text-left font-medium">Status</th>
                <th className="px-3 py-3 text-center font-medium">Flag</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-0">
                    <EmptyState
                      icon={Search}
                      heading="No transactions match"
                      subtext="Adjust the filters to see more results."
                    />
                  </td>
                </tr>
              ) : (
                filtered.map((t) => {
                  const isOpen = open[t.id];
                  return (
                    <Fragment key={t.id}>
                      <tr
                        onClick={() =>
                          setOpen((p) => ({ ...p, [t.id]: !p[t.id] }))
                        }
                        className="cursor-pointer border-b border-border transition-colors hover:bg-bg-subtle/70"
                      >
                        <td className="whitespace-nowrap px-3 py-3 text-text-secondary">
                          {formatDate(t.date)}
                        </td>
                        <td className="px-3 py-3">
                          <span className="flex items-center gap-1 font-data text-xs text-text-secondary">
                            <ChevronRight
                              size={13}
                              className={`transition-transform ${
                                isOpen ? "rotate-90" : ""
                              }`}
                              aria-hidden="true"
                            />
                            {t.id}
                          </span>
                        </td>
                        <td className="max-w-[200px] truncate px-3 py-3 text-text-primary">
                          {t.description}
                        </td>
                        <td className="px-3 py-3 text-text-secondary">
                          {t.counterparty}
                        </td>
                        <td className="px-3 py-3 text-text-secondary">
                          {t.category}
                          <span className="block text-xs text-text-secondary/70">
                            {t.subCategory}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className="text-sm font-medium"
                            style={{
                              color:
                                t.type === "Credit"
                                  ? "var(--success)"
                                  : "var(--destructive)",
                            }}
                          >
                            {t.type}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 text-right font-data text-text-primary">
                          {t.type === "Credit" ? "+" : "-"}
                          {naira(t.amount)}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 text-right font-data text-text-secondary">
                          {naira(t.balanceAfter)}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <span
                            className="font-data text-xs font-medium"
                            style={{ color: confidenceColor(t.confidence) }}
                          >
                            {t.confidence}%
                          </span>
                        </td>
                        <td className="px-3 py-3 text-text-secondary">
                          {t.status}
                        </td>
                        <td className="px-3 py-3 text-center">
                          {t.flagged && (
                            <Flag
                              size={14}
                              className="inline text-destructive"
                              aria-label="Flagged"
                            />
                          )}
                        </td>
                      </tr>
                      {isOpen && (
                        <tr className="border-b border-border bg-bg-subtle/40">
                          <td colSpan={11} className="px-4 py-4">
                            <div className="grid gap-4 md:grid-cols-2">
                              <dl className="grid grid-cols-[120px_1fr] gap-x-3 gap-y-1.5 text-sm">
                                <dt className="text-text-secondary">Channel</dt>
                                <dd className="text-text-primary">{t.channel}</dd>
                                <dt className="text-text-secondary">Reference</dt>
                                <dd className="font-data text-text-primary">
                                  {t.reference}
                                </dd>
                                <dt className="text-text-secondary">Narration</dt>
                                <dd className="text-text-primary">
                                  {t.narration}
                                </dd>
                                <dt className="text-text-secondary">Timestamp</dt>
                                <dd className="text-text-primary">
                                  {formatDateTime(t.timestamp)}
                                </dd>
                              </dl>
                              <div className="rounded-md border border-l-2 border-border border-l-brand-primary bg-white p-3">
                                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-secondary">
                                  AI classification reasoning
                                </p>
                                <p className="text-sm text-text-primary">
                                  {t.classificationReasoning}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
