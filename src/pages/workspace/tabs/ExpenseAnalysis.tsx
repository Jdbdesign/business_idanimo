import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import { AlertTriangle } from "lucide-react";
import { ChartBox } from "@/components/charts/ChartBox";
import { NairaTooltip } from "@/components/charts/ChartTooltips";
import { SourceTable } from "@/components/workspace/SourceTable";
import { naira, nairaCompact, confidenceColor } from "@/lib/format";
import { CATEGORY_COLORS, CHART } from "@/lib/chartColors";
import type { AnalysisReport } from "@/types";

export function ExpenseAnalysis({ report }: { report: AnalysisReport }) {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Spending categories
        </h2>
        <SourceTable
          rows={report.expenseCategories}
          transactions={report.transactions}
          nameHeader="Category"
        />
      </section>

      {/* Monthly spending stacked bar */}
      <section className="rounded-md border border-border bg-white p-5 shadow-card">
        <h2 className="mb-4 font-display text-md font-bold text-text-primary">
          Monthly spending
        </h2>
        <ChartBox height={260}>
          {(w, h) => (
            <BarChart
              width={w}
              height={h}
              data={report.monthlySpend}
              margin={{ top: 4, right: 8, bottom: 0, left: 8 }}
            >
              <CartesianGrid vertical={false} stroke={CHART.border} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={{ stroke: CHART.border }}
                tick={{ fontSize: 11, fill: CHART.grey }}
              />
              <YAxis
                tickFormatter={(v) => nairaCompact(v)}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: CHART.grey }}
                width={56}
              />
              <Tooltip
                cursor={{ fill: "rgba(27,107,58,0.06)" }}
                content={<NairaTooltip />}
              />
              {report.spendCategories.map((cat, i) => (
                <Bar
                  key={cat}
                  dataKey={cat}
                  name={cat}
                  stackId="spend"
                  fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]}
                  isAnimationActive={false}
                  radius={
                    i === report.spendCategories.length - 1 ? [3, 3, 0, 0] : 0
                  }
                />
              ))}
            </BarChart>
          )}
        </ChartBox>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {report.spendCategories.map((cat, i) => (
            <li
              key={cat}
              className="flex items-center gap-1.5 text-xs text-text-secondary"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                }}
              />
              {cat}
            </li>
          ))}
        </ul>
      </section>

      {/* Top counterparties */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Top counterparties (outflows)
        </h2>
        <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-right font-medium">Transactions</th>
                <th className="px-4 py-3 text-right font-medium">Total Amount</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Risk Signal</th>
              </tr>
            </thead>
            <tbody>
              {report.topCounterparties.map((cp) => (
                <tr
                  key={cp.name}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-3.5 font-medium text-text-primary">
                    {cp.name}
                  </td>
                  <td className="px-4 py-3.5 text-right font-data text-text-primary">
                    {cp.transactionCount}
                  </td>
                  <td className="px-4 py-3.5 text-right font-data text-text-primary">
                    {naira(cp.totalAmount)}
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary">
                    {cp.category}
                  </td>
                  <td className="px-4 py-3.5">
                    {cp.riskSignal ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-destructive">
                        <AlertTriangle size={14} aria-hidden="true" />
                        Flagged
                      </span>
                    ) : (
                      <span className="text-sm text-text-secondary">None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recurring obligations */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Recurring obligations
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {report.recurringObligations.map((ob) => (
            <div
              key={ob.id}
              className="flex items-center gap-4 rounded-md border border-border bg-white p-4 shadow-card"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text-primary">
                  {ob.name}
                </p>
                <p className="mt-0.5 font-data text-md font-medium text-text-primary">
                  {naira(ob.monthlyAmount)}
                  <span className="text-xs font-normal text-text-secondary">
                    {" "}
                    / month
                  </span>
                </p>
                <p className="mt-1 text-xs" style={{ color: confidenceColor(ob.confidence) }}>
                  {ob.confidence}% confidence
                </p>
              </div>
              <div className="w-28 flex-shrink-0">
                <ChartBox height={44}>
                  {(w, h) => (
                    <LineChart
                      width={w}
                      height={h}
                      data={ob.history.map((v, i) => ({ i, v }))}
                      margin={{ top: 4, right: 2, bottom: 4, left: 2 }}
                    >
                      <Line
                        type="monotone"
                        dataKey="v"
                        stroke={CHART.brandPrimary}
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  )}
                </ChartBox>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
