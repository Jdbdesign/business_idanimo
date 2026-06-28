/** Trigger a client-side download of text content as a file. */
export function downloadFile(
  filename: string,
  content: string,
  mime = "text/plain",
) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Build a CSV string from rows of objects with the given headers. */
export function toCsv(
  headers: { key: string; label: string }[],
  rows: Record<string, unknown>[],
): string {
  const escape = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = headers.map((h) => escape(h.label)).join(",");
  const body = rows
    .map((row) => headers.map((h) => escape(row[h.key])).join(","))
    .join("\n");
  return `${head}\n${body}`;
}

/** Mock report download (demo). Generates a small text blob. */
export function downloadMockReport(borrowerName: string, format: string) {
  downloadFile(
    `${borrowerName.replace(/\s+/g, "_")}_Idanimo_Report.${format}`,
    `Business Idanimo report for ${borrowerName}\nGenerated for demonstration purposes.\nFormat: ${format.toUpperCase()}`,
  );
}
