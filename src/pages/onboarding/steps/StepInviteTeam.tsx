import { Plus, Trash2 } from "lucide-react";
import { ALL_ROLES } from "@/hooks/useRole";
import type { Role } from "@/types";
import type { StepProps } from "../wizardTypes";

export function StepInviteTeam({ data, update }: StepProps) {
  function updateRow(index: number, patch: Partial<{ email: string; role: Role }>) {
    update({
      invites: data.invites.map((row, i) =>
        i === index ? { ...row, ...patch } : row,
      ),
    });
  }

  function removeRow(index: number) {
    update({ invites: data.invites.filter((_, i) => i !== index) });
  }

  function addRow() {
    update({ invites: [...data.invites, { email: "", role: "Credit Officer" }] });
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-secondary">
        Invite your team (optional - you can do this later).
      </p>

      <div className="flex flex-col gap-3">
        {data.invites.map((row, i) => (
          <div key={i} className="flex items-center gap-3">
            <input
              type="email"
              value={row.email}
              onChange={(e) => updateRow(i, { email: e.target.value })}
              placeholder="colleague@company.ng"
              aria-label={`Invite email ${i + 1}`}
              className="h-10 flex-1 rounded-sm border border-border bg-white px-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-brand-primary"
            />
            <select
              value={row.role}
              onChange={(e) => updateRow(i, { role: e.target.value as Role })}
              aria-label={`Role ${i + 1}`}
              className="h-10 w-44 rounded-sm border border-border bg-white px-2 text-sm text-text-primary focus:border-brand-primary"
            >
              {ALL_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => removeRow(i)}
              aria-label={`Remove invite row ${i + 1}`}
              className="flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle hover:text-destructive"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addRow}
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
      >
        <Plus size={15} aria-hidden="true" />
        Add another
      </button>
    </div>
  );
}
