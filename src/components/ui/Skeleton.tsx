// Shimmer skeletons for loading states. The .skeleton utility (index.css)
// already respects prefers-reduced-motion (animation disabled globally).

interface SkeletonRowProps {
  columns?: number;
}

export function SkeletonRow({ columns = 5 }: SkeletonRowProps) {
  return (
    <tr className="border-b border-border" aria-hidden="true">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div
            className="skeleton h-3.5 rounded-sm"
            style={{ width: `${55 + ((i * 37) % 40)}%` }}
          />
        </td>
      ))}
    </tr>
  );
}

interface SkeletonCardProps {
  className?: string;
  lines?: number;
}

export function SkeletonCard({ className = "", lines = 3 }: SkeletonCardProps) {
  return (
    <div
      className={`rounded-md border border-border bg-white p-5 shadow-card ${className}`}
      aria-hidden="true"
    >
      <div className="skeleton mb-4 h-9 w-9 rounded-md" />
      <div className="skeleton mb-2 h-6 w-2/3 rounded-sm" />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton mt-2 h-3 rounded-sm"
          style={{ width: `${80 - i * 12}%` }}
        />
      ))}
    </div>
  );
}

/** Generic rectangular shimmer block (charts, gauges). */
export function SkeletonBlock({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`skeleton rounded-md ${className}`} style={style} aria-hidden="true" />
  );
}
