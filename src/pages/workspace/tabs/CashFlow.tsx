import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { ChartBox } from "@/components/charts/ChartBox";
import { NairaTooltip } from "@/components/charts/ChartTooltips";
import { naira, nairaCompact } from "@/lib/format";
import { CHART } from "@/lib/chartColors";
import type { AnalysisReport } from "@/types";

export function CashFlow({ report }: { report: AnalysisReport }) {
  const { liquidity } = report;

  return (
    <div className="flex flex-col gap-6">
      {/* Balance trajectory */}
      <section className="rounded-md border border-border bg-white p-5 shadow-card">
        <h2 className="mb-4 font-display text-md font-bold text-text-primary">
          Monthly balance trajectory
        </h2>
        <ChartBox height={280}>
          {(w, h) => (
            <LineChart
              width={w}
              height={h}
              data={report.cashFlow}
              margin={{ top: 4, right: 12, bottom: 0, left: 8 }}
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
              <Tooltip content={<NairaTooltip hideZero={false} />} />
              <Legend
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                iconType="plainline"
              />
              <Line
                type="monotone"
                dataKey="opening"
                name="Opening balance"
                stroke={CHART.info}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="closing"
                name="Closing balance"
                stroke={CHART.brandPrimary}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="net"
                name="Net movement"
                stroke={CHART.accent}
                strokeWidth={2}
                strokeDasharray="4 3"
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          )}
        </ChartBox>
      </section>

      {/* Cash flow summary table */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Cash flow summary
        </h2>
        <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
                <th className="px-4 py-3 text-left font-medium">Month</th>
                <th className="px-4 py-3 text-right font-medium">Opening</th>
                <th className="px-4 py-3 text-right font-medium">Total Inflow</th>
                <th className="px-4 py-3 text-right font-medium">Total Outflow</th>
                <th className="px-4 py-3 text-right font-medium">Net</th>
                <th className="px-4 py-3 text-right font-medium">Closing</th>
              </tr>
            </thead>
            <tbody>
              {report.cashFlow.map((row) => (
                <tr
                  key={row.month}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {row.month}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary">
                    {naira(row.opening)}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-success">
                    {naira(row.inflow)}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary">
                    {naira(row.outflow)}
                  </td>
                  <td
                    className="px-4 py-3 text-right font-data font-medium"
                    style={{
                      color:
                        row.net >= 0 ? "var(--success)" : "var(--destructive)",
                    }}
                  >
                    {row.net >= 0 ? "+" : ""}
                    {naira(row.net)}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary">
                    {naira(row.closing)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Liquidity risk indicators */}
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Liquidity risk
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {liquidity.daysInNegative}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Avg days in negative balance per month
            </p>
          </div>
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {liquidity.overdraftUtilisation}%
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Overdraft utilisation
            </p>
          </div>
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {liquidity.avgDaysToNearZero}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Avg days to near-zero after a large deposit
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
