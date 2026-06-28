import { ShieldAlert, Trash2, GripVertical } from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import type { GateSeverity, RiskGate } from "@/types";

const SEVERITY_COLOR: Record<GateSeverity, string> = {
  High: "var(--destructive)",
  Medium: "var(--warning)",
  Low: "var(--brand-accent)",
};

interface RiskGateCardProps {
  gate: RiskGate;
  onToggle: (enabled: boolean) => void;
  onDelete?: () => void;
  draggable?: boolean;
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement>;
}

export function RiskGateCard({
  gate,
  onToggle,
  onDelete,
  draggable,
  dragHandleProps,
}: RiskGateCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-md border border-border bg-white p-4">
      {draggable && (
        <button
          type="button"
          aria-label="Drag to reorder"
          className="mt-0.5 cursor-grab text-text-secondary hover:text-text-primary active:cursor-grabbing"
          {...dragHandleProps}
        >
          <GripVertical size={16} aria-hidden="true" />
        </button>
      )}
      <span
        className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md"
        style={{
          color: SEVERITY_COLOR[gate.severity],
          backgroundColor: `color-mix(in srgb, ${SEVERITY_COLOR[gate.severity]} 12%, white)`,
        }}
      >
        <ShieldAlert size={17} aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-text-primary">{gate.name}</p>
          <span
            className="rounded-sm px-1.5 py-0.5 text-xs font-medium"
            style={{
              color: SEVERITY_COLOR[gate.severity],
              backgroundColor: `color-mix(in srgb, ${SEVERITY_COLOR[gate.severity]} 12%, white)`,
            }}
          >
            {gate.severity}
          </span>
          {gate.custom && (
            <span className="rounded-sm bg-bg-subtle px-1.5 py-0.5 text-xs text-text-secondary">
              Custom
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-text-secondary">{gate.description}</p>
      </div>

      <div className="flex items-center gap-2">
        {onDelete && gate.custom && (
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${gate.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle hover:text-destructive"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        )}
        <Toggle
          checked={gate.enabled}
          onCheckedChange={onToggle}
          label={`Enable ${gate.name}`}
        />
      </div>
    </div>
  );
}
