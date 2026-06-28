import { Check, Download } from "lucide-react";
import { usePageTitle } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { naira, formatDate } from "@/lib/format";
import { downloadFile } from "@/lib/download";

const PLAN_FEATURES = [
  "Up to 1,000 analyses per month",
  "Unlimited team members",
  "Statement integrity and fraud detection",
  "Transaction Trace and API access",
];

const INVOICES = [
  { id: "INV-2025-001", date: "2025-01-01", amount: 450_000, status: "Paid" },
  { id: "INV-2024-012", date: "2024-12-01", amount: 450_000, status: "Paid" },
  { id: "INV-2024-011", date: "2024-11-01", amount: 450_000, status: "Paid" },
];

export function Billing() {
  usePageTitle("Billing");

  return (
    <div className="p-6 lg:p-8">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        {/* Current plan */}
        <section className="rounded-md border border-border bg-white p-6 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-text-secondary">
                Current plan
              </p>
              <h2 className="font-display text-xl font-bold text-text-primary">
                Growth
              </h2>
            </div>
            <p className="font-display text-2xl font-bold text-text-primary">
              {naira(450_000)}
              <span className="text-sm font-normal text-text-secondary">
                {" "}
                / month
              </span>
            </p>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {PLAN_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-text-primary">
                <Check size={15} className="text-success" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            <Button>Upgrade plan</Button>
            <Button variant="outline">Manage payment method</Button>
          </div>
        </section>

        {/* Usage this cycle */}
        <section className="rounded-md border border-border bg-white p-6 shadow-card">
          <h2 className="mb-4 font-display text-md font-bold text-text-primary">
            Usage this cycle
          </h2>
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Analyses</span>
                <span className="font-data text-text-primary">128 / 1,000</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-brand-primary" style={{ width: "12.8%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">API calls</span>
                <span className="font-data text-text-primary">18,420 / 50,000</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-brand-primary" style={{ width: "37%" }} />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Invoices */}
      <section className="mt-6">
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Invoices
        </h2>
        <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
                <th className="px-4 py-3 text-left font-medium">Invoice</th>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-right font-medium">Amount</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-data text-text-primary">{inv.id}</td>
                  <td className="px-4 py-3 text-text-secondary">
                    {formatDate(inv.date)}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary">
                    {naira(inv.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                      <Check size={14} aria-hidden="true" />
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        downloadFile(
                          `${inv.id}.txt`,
                          `Business Idanimo invoice ${inv.id}\nDate: ${inv.date}\nAmount: ${naira(inv.amount)}\nStatus: ${inv.status}`,
                        )
                      }
                    >
                      <Download size={14} aria-hidden="true" />
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
