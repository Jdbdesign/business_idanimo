import type { ReactNode } from "react";
import { useElementWidth } from "@/hooks/useElementWidth";

interface ChartBoxProps {
  height: number;
  children: (width: number, height: number) => ReactNode;
}

/**
 * Measures its own width (reliable in headless/screenshot contexts) and hands
 * concrete pixel dimensions to a Recharts chart. Replaces ResponsiveContainer.
 */
export function ChartBox({ height, children }: ChartBoxProps) {
  const [ref, width] = useElementWidth();
  return (
    <div ref={ref} style={{ width: "100%", height }}>
      {width > 0 && children(width, height)}
    </div>
  );
}
