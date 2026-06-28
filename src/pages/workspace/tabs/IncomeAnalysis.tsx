import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ChartBox } from "@/components/charts/ChartBox";
import { NairaTooltip } from "@/components/charts/ChartTooltips";
import { SourceTable } from "@/components/workspace/SourceTable";
import { nairaCompact } from "@/lib/format";
import { CHART, CATEGORY_COLORS } from "@/lib/chartColors";
import type { AnalysisReport } from "@/types";

const INCOME_SERIES = [
  { key: "salary", name: "Salary", color: CHART.brandPrimary },
  { key: "business", name: "Business", color: CHART.info },
  { key: "investment", name: "Investment", color: CHART.accent },
  { key: "transfer", name: "P2P Transfer", color: "#8E44AD" },
];

export function IncomeAnalysis({ report }: { report: AnalysisReport }) {
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Income sources
        </h2>
        <SourceTable
          rows={report.incomeSources}
          transactions={report.transactions}
          nameHeader="Source Name"
        />
      </section>

      <div className="grid gap-6 2xl:grid-cols-[3fr_2fr]">
        {/* Monthly income stacked bar */}
        <section className="rounded-md border border-border bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-md font-bold text-text-primary">
            Monthly income
          </h2>
          <ChartBox height={260}>
            {(w, h) => (
              <BarChart
                width={w}
                height={h}
                data={report.monthlyIncome}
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
                {INCOME_SERIES.map((s) => (
                  <Bar
                    key={s.key}
                    dataKey={s.key}
                    name={s.name}
                    stackId="income"
                    fill={s.color}
                    isAnimationActive={false}
                    radius={s.key === "transfer" ? [3, 3, 0, 0] : 0}
                  />
                ))}
              </BarChart>
            )}
          </ChartBox>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {INCOME_SERIES.map((s) => (
              <li key={s.key} className="flex items-center gap-1.5 text-xs text-text-secondary">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.name}
              </li>
            ))}
          </ul>
        </section>

        {/* Income classification donut */}
        <section className="rounded-md border border-border bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-md font-bold text-text-primary">
            Income classification
          </h2>
          <ChartBox height={220}>
            {(w, h) => (
              <PieChart width={w} height={h}>
                <Pie
                  data={report.incomeClassification}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={2}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {report.incomeClassification.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [`${value}%`, name]}
                />
              </PieChart>
            )}
          </ChartBox>
          <ul className="mt-3 flex flex-col gap-1.5">
            {report.incomeClassification.map((seg, i) => (
              <li key={seg.name} className="flex items-center gap-2 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                  }}
                />
                <span className="text-text-secondary">{seg.name}</span>
                <span className="ml-auto font-data font-medium text-text-primary">
                  {seg.value}%
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Insight callout */}
      <div className="rounded-md border border-l-4 border-border border-l-brand-accent bg-brand-accent-soft/40 p-4 text-sm text-text-primary">
        {report.incomeCallout}
      </div>
    </div>
  );
}
