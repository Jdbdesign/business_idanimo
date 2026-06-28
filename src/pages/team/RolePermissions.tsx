import { Link } from "react-router-dom";
import { Check, Minus, X, ArrowLeft } from "lucide-react";
import { usePageTitle } from "@/components/shell/AppShell";
import { ALL_ROLES, accessLevel } from "@/hooks/useRole";
import type { Feature } from "@/types";

const FEATURES: { feature: Feature; label: string }[] = [
  { feature: "overview", label: "Overview dashboard" },
  { feature: "borrowers", label: "Borrowers" },
  { feature: "borrower-data", label: "Borrower data" },
  { feature: "invitations", label: "Invitations" },
  { feature: "workspace", label: "Financial workspace" },
  { feature: "classified-transactions", label: "Classified transactions" },
  { feature: "statement-integrity", label: "Statement integrity" },
  { feature: "team", label: "Team management" },
  { feature: "configuration", label: "Configuration" },
  { feature: "api-keys", label: "API keys" },
  { feature: "billing", label: "Billing" },
];

function Cell({ level }: { level: "full" | "read" | "none" }) {
  if (level === "full")
    return (
      <span className="inline-flex text-success" aria-label="Full access">
        <Check size={17} aria-hidden="true" />
      </span>
    );
  if (level === "read")
    return (
      <span className="inline-flex text-warning" aria-label="Read-only">
        <Minus size={17} aria-hidden="true" />
      </span>
    );
  return (
    <span className="inline-flex text-text-secondary/50" aria-label="No access">
      <X size={16} aria-hidden="true" />
    </span>
  );
}

export function RolePermissions() {
  usePageTitle("Role Permissions");

  return (
    <div className="p-6 lg:p-8">
      <Link
        to="/team"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to team
      </Link>

      <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle/60">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-text-secondary">
                  Feature
                </th>
                {ALL_ROLES.map((role) => (
                  <th
                    key={role}
                    className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wide text-text-secondary"
                  >
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map(({ feature, label }) => (
                <tr key={feature} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {label}
                  </td>
                  {ALL_ROLES.map((role) => (
                    <td key={role} className="px-4 py-3 text-center">
                      <Cell level={accessLevel(role, feature)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-6 text-sm text-text-secondary">
        <span className="flex items-center gap-1.5">
          <Check size={15} className="text-success" aria-hidden="true" />
          Full access
        </span>
        <span className="flex items-center gap-1.5">
          <Minus size={15} className="text-warning" aria-hidden="true" />
          Read-only
        </span>
        <span className="flex items-center gap-1.5">
          <X size={15} className="text-text-secondary/50" aria-hidden="true" />
          No access
        </span>
      </div>
    </div>
  );
}
