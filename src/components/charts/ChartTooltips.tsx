import { naira } from "@/lib/format";

interface TooltipPayloadItem {
  name: string;
  value: number;
  color?: string;
  dataKey?: string;
}

interface NairaTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  /** Hide series with a zero value. */
  hideZero?: boolean;
}

/** Recharts tooltip with naira formatting and a total. */
export function NairaTooltip({
  active,
  payload,
  label,
  hideZero = true,
}: NairaTooltipProps) {
  if (!active || !payload?.length) return null;
  const rows = hideZero ? payload.filter((p) => p.value !== 0) : payload;
  const total = payload.reduce((sum, p) => sum + (p.value || 0), 0);

  return (
    <div className="rounded-md border border-border bg-white px-3 py-2 text-sm shadow-card">
      {label && (
        <p className="mb-1 font-medium text-text-primary">{label}</p>
      )}
      <ul className="flex flex-col gap-1">
        {rows.map((p) => (
          <li key={p.name} className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
              aria-hidden="true"
            />
            <span className="text-text-secondary">{p.name}</span>
            <span className="ml-auto font-data font-medium text-text-primary">
              {naira(p.value)}
            </span>
          </li>
        ))}
      </ul>
      {rows.length > 1 && (
        <div className="mt-1 flex justify-between gap-4 border-t border-border pt-1">
          <span className="text-text-secondary">Total</span>
          <span className="font-data font-medium text-text-primary">
            {naira(total)}
          </span>
        </div>
      )}
    </div>
  );
}
