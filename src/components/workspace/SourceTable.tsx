import { Fragment, useState } from "react";
import { ChevronRight } from "lucide-react";
import { naira, confidenceColor, formatDate } from "@/lib/format";
import type { Transaction } from "@/types";

interface SourceRow {
  id: string;
  name: string;
  classification: string;
  regularity: string;
  monthlyAverage: number;
  total: number;
  confidence: number;
  transactionIds: string[];
}

interface SourceTableProps {
  rows: SourceRow[];
  transactions: Transaction[];
  nameHeader: string;
}

export function SourceTable({ rows, transactions, nameHeader }: SourceTableProps) {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
            <th className="px-4 py-3 text-left font-medium">{nameHeader}</th>
            <th className="px-4 py-3 text-left font-medium">Classification</th>
            <th className="px-4 py-3 text-left font-medium">Regularity</th>
            <th className="px-4 py-3 text-right font-medium">Monthly Avg</th>
            <th className="px-4 py-3 text-right font-medium">Total</th>
            <th className="px-4 py-3 text-right font-medium">Confidence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isOpen = open[row.id];
            const txns = transactions.filter((t) =>
              row.transactionIds.includes(t.id),
            );
            return (
              <Fragment key={row.id}>
                <tr
                  onClick={() =>
                    setOpen((p) => ({ ...p, [row.id]: !p[row.id] }))
                  }
                  className="cursor-pointer border-b border-border transition-colors last:border-0 hover:bg-bg-subtle/70"
                >
                  <td className="px-4 py-3.5">
                    <span className="flex items-center gap-2 font-medium text-text-primary">
                      <ChevronRight
                        size={15}
                        className={`text-text-secondary transition-transform ${
                          isOpen ? "rotate-90" : ""
                        }`}
                        aria-hidden="true"
                      />
                      {row.name}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary">
                    {row.classification}
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary">
                    {row.regularity}
                  </td>
                  <td className="px-4 py-3.5 text-right font-data text-text-primary">
                    {naira(row.monthlyAverage)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-data text-text-primary">
                    {naira(row.total)}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span
                      className="font-data font-medium"
                      style={{ color: confidenceColor(row.confidence) }}
                    >
                      {row.confidence}%
                    </span>
                  </td>
                </tr>
                {isOpen && (
                  <tr className="border-b border-border bg-bg-subtle/40">
                    <td colSpan={6} className="px-4 py-3">
                      {txns.length === 0 ? (
                        <p className="text-sm text-text-secondary">
                          No individual transactions available for this source.
                        </p>
                      ) : (
                        <ul className="flex flex-col gap-2">
                          {txns.map((t) => (
                            <li
                              key={t.id}
                              className="flex items-center justify-between gap-3 rounded-sm bg-white px-3 py-2"
                            >
                              <span className="font-data text-xs text-text-secondary">
                                {t.id}
                              </span>
                              <span className="flex-1 truncate text-sm text-text-primary">
                                {t.description}
                              </span>
                              <span className="text-xs text-text-secondary">
                                {formatDate(t.date)}
                              </span>
                              <span className="font-data text-sm font-medium text-text-primary">
                                {naira(t.amount)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
