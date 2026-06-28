import { useLayoutEffect, useRef, useState } from "react";

/**
 * Returns a ref and the measured pixel width of the element. Reads width
 * synchronously on mount (useLayoutEffect, before paint) and keeps it updated
 * via ResizeObserver. More reliable than Recharts ResponsiveContainer in
 * headless/screenshot environments where the observer callback may lag.
 */
export function useElementWidth<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
