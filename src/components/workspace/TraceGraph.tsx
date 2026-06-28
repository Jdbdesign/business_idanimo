import { useMemo, useState } from "react";
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
  type SimulationNodeDatum,
} from "d3-force";
import { useElementWidth } from "@/hooks/useElementWidth";
import { naira } from "@/lib/format";
import type { TraceEdge, TraceNode } from "@/types";

const NODE_COLOR: Record<TraceNode["nodeType"], string> = {
  primary: "#1B6B3A",
  income: "#2980B9",
  outflow: "#E67E22",
  circular: "#C0392B",
  unknown: "#5C6B73",
};

const NODE_LABEL: Record<TraceNode["nodeType"], string> = {
  primary: "Borrower",
  income: "Income source",
  outflow: "Outflow destination",
  circular: "Circular (review)",
  unknown: "Unknown entity",
};

interface SimNode extends SimulationNodeDatum, TraceNode {}

interface TraceGraphProps {
  nodes: TraceNode[];
  edges: TraceEdge[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function radius(node: TraceNode): number {
  if (node.nodeType === "primary") return 30;
  return 12 + Math.min(14, node.totalFlow / 120_000);
}

export function TraceGraph({
  nodes,
  edges,
  selectedId,
  onSelect,
}: TraceGraphProps) {
  const [box, width] = useElementWidth();
  const [hover, setHover] = useState<{ node: SimNode; x: number; y: number } | null>(
    null,
  );
  const height = 420;

  // Run the simulation to a settled layout once we know the width.
  const layout = useMemo(() => {
    if (width === 0) return null;
    const simNodes: SimNode[] = nodes.map((n) => ({ ...n }));
    const simLinks = edges.map((e) => ({
      source: e.source,
      target: e.target,
      amount: e.amount,
    }));

    const sim = forceSimulation(simNodes)
      .force(
        "link",
        forceLink(simLinks)
          .id((d: SimulationNodeDatum & { id?: string }) => d.id ?? "")
          .distance(110)
          .strength(0.5),
      )
      .force("charge", forceManyBody().strength(-420))
      .force("center", forceCenter(width / 2, height / 2))
      .force("collide", forceCollide<SimNode>().radius((d) => radius(d) + 14))
      .stop();

    sim.tick(300);

    // Clamp inside the viewport.
    for (const n of simNodes) {
      const r = radius(n);
      n.x = Math.max(r + 6, Math.min(width - r - 6, n.x ?? width / 2));
      n.y = Math.max(r + 6, Math.min(height - r - 6, n.y ?? height / 2));
    }

    const byId = new Map(simNodes.map((n) => [n.id, n]));
    const renderEdges = edges.map((e) => ({
      ...e,
      sx: byId.get(e.source)!.x!,
      sy: byId.get(e.source)!.y!,
      tx: byId.get(e.target)!.x!,
      ty: byId.get(e.target)!.y!,
    }));

    const maxAmount = Math.max(...edges.map((e) => e.amount));
    return { simNodes, renderEdges, maxAmount };
  }, [nodes, edges, width]);

  return (
    <div className="relative">
      <div ref={box} className="w-full overflow-hidden rounded-md bg-bg-subtle/40">
        {layout && (
          <svg width={width} height={height} role="img" aria-label="Transaction trace network">
            <defs>
              <marker
                id="trace-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M0 0 L10 5 L0 10 z" fill="#9aa7ad" />
              </marker>
            </defs>

            {/* Edges */}
            {layout.renderEdges.map((e, i) => (
              <line
                key={i}
                x1={e.sx}
                y1={e.sy}
                x2={e.tx}
                y2={e.ty}
                stroke="#c3ccc6"
                strokeWidth={1 + (e.amount / layout.maxAmount) * 4}
                strokeOpacity={
                  selectedId &&
                  e.source !== selectedId &&
                  e.target !== selectedId
                    ? 0.25
                    : 0.7
                }
                markerEnd="url(#trace-arrow)"
              />
            ))}

            {/* Nodes */}
            {layout.simNodes.map((n) => {
              const r = radius(n);
              const isSelected = selectedId === n.id;
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x},${n.y})`}
                  className="cursor-pointer"
                  onClick={() => onSelect(n.id)}
                  onMouseEnter={() =>
                    setHover({ node: n, x: n.x ?? 0, y: n.y ?? 0 })
                  }
                  onMouseLeave={() => setHover(null)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${n.label}, ${NODE_LABEL[n.nodeType]}`}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      onSelect(n.id);
                    }
                  }}
                >
                  <circle
                    r={r}
                    fill={NODE_COLOR[n.nodeType]}
                    stroke={isSelected ? "#02111A" : "white"}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    y={r + 13}
                    textAnchor="middle"
                    className="pointer-events-none font-sans"
                    style={{ fontSize: 11, fill: "#0D1E26" }}
                  >
                    {n.label.length > 18 ? `${n.label.slice(0, 17)}…` : n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Hover tooltip */}
      {hover && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md bg-bg-deep px-3 py-2 text-xs text-text-inverse shadow-modal"
          style={{ left: hover.x, top: hover.y - 12 }}
        >
          <p className="font-medium">{hover.node.label}</p>
          <p className="text-white/70">{NODE_LABEL[hover.node.nodeType]}</p>
          <p className="mt-1 font-data">
            {naira(hover.node.totalFlow)} · {hover.node.transactionCount} txns
          </p>
        </div>
      )}

      {/* Legend */}
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        {(
          ["primary", "income", "outflow", "circular", "unknown"] as const
        ).map((type) => (
          <li key={type} className="flex items-center gap-1.5 text-xs text-text-secondary">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: NODE_COLOR[type] }}
            />
            {NODE_LABEL[type]}
          </li>
        ))}
      </ul>
    </div>
  );
}
