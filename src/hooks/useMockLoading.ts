import { useEffect, useState } from "react";

/**
 * Simulates an async data fetch so skeleton loading states are demonstrable.
 * Returns true for `delay` ms after mount, then false.
 */
export function useMockLoading(delay = 600): boolean {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return loading;
}
