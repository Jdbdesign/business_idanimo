// Shared formatting helpers. Rules from TASKS.md "Notes for Claude Code".

/** Naira with comma-separated thousands, no decimals. e.g. ₦1,470,000 */
export function naira(amount: number): string {
  const rounded = Math.round(amount);
  return `₦${rounded.toLocaleString("en-NG")}`;
}

/** Compact naira for chart axes / averages. e.g. ₦122.4K, ₦1.5M */
export function nairaCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}₦${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}₦${(abs / 1_000).toFixed(1)}K`;
  return `${sign}₦${Math.round(abs)}`;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** DD Mon YYYY. e.g. 24 Jan 2025 */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const day = String(d.getDate()).padStart(2, "0");
  return `${day} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** DD Mon YYYY, HH:MM for timestamps */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${formatDate(iso)}, ${time}`;
}

/** Relative "time ago" string for activity feeds. */
export function timeAgo(iso: string, now: Date = new Date()): string {
  const then = new Date(iso).getTime();
  const seconds = Math.round((now.getTime() - then) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

// ---------------------------------------------------------------------------
// Score & confidence colour coding (consistent across the whole app)
// ---------------------------------------------------------------------------

/** Idanimo Score band: 0-300 red, 301-500 orange, 501-650 yellow, 651-850 green.
 *  Used for TEXT, so the green band uses the AA-safe --success shade. */
export function scoreColor(score: number): string {
  if (score <= 300) return "var(--score-red)";
  if (score <= 500) return "var(--score-orange)";
  if (score <= 650) return "var(--score-yellow)";
  return "var(--success)";
}

export function scoreLabel(score: number): string {
  if (score <= 300) return "High Risk";
  if (score <= 500) return "Medium Risk";
  if (score <= 650) return "Low Risk";
  return "Trusted";
}

/** Confidence: 0-40 red, 41-70 yellow, 71-100 green (text, so AA-safe green). */
export function confidenceColor(pct: number): string {
  if (pct <= 40) return "var(--score-red)";
  if (pct <= 70) return "var(--score-yellow)";
  return "var(--success)";
}

/** 0-100 dimension bar: <=33 red, <=55 orange, <=70 yellow, else green */
export function dimensionColor(pct: number): string {
  if (pct <= 33) return "var(--score-red)";
  if (pct <= 55) return "var(--score-orange)";
  if (pct <= 70) return "var(--score-yellow)";
  return "var(--score-green)";
}

/** Initials for avatar fallbacks. e.g. "Ngozi Eze" -> "NE" */
export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

/** Deterministic colour for bank chips / avatars from a string key. */
const CHIP_COLORS = [
  "#1B6B3A",
  "#2980B9",
  "#E67E22",
  "#8E44AD",
  "#16A085",
  "#C0392B",
  "#D4A017",
  "#2C3E50",
];

export function chipColor(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return CHIP_COLORS[hash % CHIP_COLORS.length];
}
