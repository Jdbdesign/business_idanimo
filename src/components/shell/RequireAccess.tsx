import { Navigate } from "react-router-dom";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { useRole } from "@/hooks/useRole";
import { NAV_PAGES } from "@/lib/navPages";
import type { Feature } from "@/types";

/**
 * Guards a route by feature. If the current user (their role plus any granted
 * page access) cannot access it, redirect to their first available page, or
 * show an access notice if they have none.
 */
export function RequireAccess({
  feature,
  children,
}: {
  feature: Feature;
  children: ReactNode;
}) {
  const { hasAccess } = useRole();

  if (hasAccess(feature)) return <>{children}</>;

  const firstAllowed = NAV_PAGES.find((p) => hasAccess(p.feature));
  if (firstAllowed && firstAllowed.feature !== feature) {
    return <Navigate to={`/${firstAllowed.feature}`} replace />;
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 p-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-subtle text-text-secondary">
        <Lock size={24} aria-hidden="true" />
      </span>
      <p className="mt-2 font-display text-lg font-bold text-text-primary">
        No access to this page
      </p>
      <p className="max-w-sm text-sm text-text-secondary">
        Your account does not have permission to view this section. Contact an
        administrator if you need access.
      </p>
    </div>
  );
}
