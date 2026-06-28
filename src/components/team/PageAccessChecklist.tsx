import { Lock } from "lucide-react";
import { NAV_PAGES } from "@/lib/navPages";
import { roleCanAccess } from "@/hooks/useRole";
import type { Feature, Role } from "@/types";

interface PageAccessChecklistProps {
  role: Role;
  value: Feature[];
  onChange: (value: Feature[]) => void;
}

/**
 * Lets an admin pick which dashboard pages a member can open. Pages outside the
 * member's role are shown but locked (access cannot exceed the role).
 */
export function PageAccessChecklist({
  role,
  value,
  onChange,
}: PageAccessChecklistProps) {
  function toggle(feature: Feature) {
    onChange(
      value.includes(feature)
        ? value.filter((f) => f !== feature)
        : [...value, feature],
    );
  }

  const grantable = NAV_PAGES.filter((p) => roleCanAccess(role, p.feature));

  function setAll(on: boolean) {
    onChange(on ? grantable.map((p) => p.feature) : []);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-text-primary">
          Dashboard page access
        </span>
        <div className="flex gap-3 text-xs">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="font-medium text-brand-primary hover:underline"
          >
            Select all
          </button>
          <button
            type="button"
            onClick={() => setAll(false)}
            className="font-medium text-text-secondary hover:underline"
          >
            Clear
          </button>
        </div>
      </div>
      <p className="text-xs text-text-secondary">
        Choose which pages this member can open. Pages outside their role are
        locked.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {NAV_PAGES.map((page) => {
          const allowed = roleCanAccess(role, page.feature);
          const checked = allowed && value.includes(page.feature);
          return (
            <label
              key={page.feature}
              className={[
                "flex items-center gap-2 rounded-sm border px-3 py-2 text-sm",
                allowed
                  ? "cursor-pointer border-border text-text-primary hover:border-brand-primary/50"
                  : "cursor-not-allowed border-border bg-bg-subtle/60 text-text-secondary",
              ].join(" ")}
            >
              {allowed ? (
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(page.feature)}
                  className="accent-brand-primary"
                />
              ) : (
                <Lock size={13} aria-hidden="true" />
              )}
              {page.label}
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** Default grant = every page the role can access. */
export function defaultPageAccess(role: Role): Feature[] {
  return NAV_PAGES.filter((p) => roleCanAccess(role, p.feature)).map(
    (p) => p.feature,
  );
}
