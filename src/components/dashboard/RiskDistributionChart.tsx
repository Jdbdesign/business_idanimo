import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useElementWidth } from "@/hooks/useElementWidth";

interface Segment {
  name: string;
  value: number;
  color: string;
}

interface RiskDistributionChartProps {
  data: Segment[];
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number; payload: Segment }[];
}) {
  if (!active || !payload?.length) return null;
  const seg = payload[0];
  return (
    <div className="rounded-md border border-border bg-white px-3 py-2 text-sm shadow-card">
      <span className="font-medium text-text-primary">{seg.name}</span>
      <span className="ml-2 text-text-secondary">{seg.value} borrowers</span>
    </div>
  );
}

export function RiskDistributionChart({ data }: RiskDistributionChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const [ref, width] = useElementWidth();
  const height = 208;

  return (
    <div className="flex flex-col items-center">
      <div ref={ref} className="relative h-52 w-full">
        {width > 0 && (
          <PieChart width={width} height={height}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={88}
              paddingAngle={2}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((seg) => (
                <Cell key={seg.name} fill={seg.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        )}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold text-text-primary">
            {total}
          </span>
          <span className="text-xs text-text-secondary">Total</span>
        </div>
      </div>

      <ul className="mt-4 grid w-full grid-cols-2 gap-2">
        {data.map((seg) => (
          <li key={seg.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: seg.color }}
              aria-hidden="true"
            />
            <span className="text-text-secondary">{seg.name}</span>
            <span className="ml-auto font-medium text-text-primary">
              {seg.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
