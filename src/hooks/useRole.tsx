import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Feature, Role, TeamMember } from "@/types";
import { useAppData } from "@/store/AppData";
import { NAV_FEATURES } from "@/lib/navPages";

// Role -> feature access matrix (design.md Section 3.3).
// "full" = can act, "read" = read-only, undefined = no access.
type Access = "full" | "read";

const MATRIX: Record<Role, Partial<Record<Feature, Access>>> = {
  Administrator: {
    overview: "full",
    borrowers: "full",
    "borrower-data": "full",
    invitations: "full",
    team: "full",
    configuration: "full",
    "api-keys": "full",
    billing: "full",
    workspace: "full",
    "classified-transactions": "full",
    "statement-integrity": "full",
    invite: "full",
    delete: "full",
  },
  "Credit Officer": {
    overview: "full",
    borrowers: "full",
    "borrower-data": "full",
    invitations: "full",
    workspace: "full",
    "classified-transactions": "full",
    "statement-integrity": "full",
    invite: "full",
  },
  Analyst: {
    overview: "full",
    borrowers: "read",
    "borrower-data": "read",
    workspace: "read",
    "classified-transactions": "read",
    "statement-integrity": "read",
  },
  Auditor: {
    overview: "read",
    workspace: "read",
    "classified-transactions": "read",
    "statement-integrity": "read",
  },
  Viewer: {
    overview: "read",
  },
};

export const ALL_ROLES: Role[] = [
  "Administrator",
  "Credit Officer",
  "Analyst",
  "Auditor",
  "Viewer",
];

interface RoleContextValue {
  /** The team member whose access is currently being applied. */
  currentUser: TeamMember;
  role: Role;
  /** Switch which member's view is active (dev "View as" toggle). */
  setCurrentUserId: (id: string) => void;
  hasAccess: (feature: Feature) => boolean;
  canEdit: (feature: Feature) => boolean;
}

const RoleContext = createContext<RoleContextValue | null>(null);

const FALLBACK_USER: TeamMember = {
  id: "tm-fallback",
  name: "Administrator",
  email: "",
  role: "Administrator",
  dateJoined: "",
  lastActive: "",
  status: "Active",
};

export function RoleProvider({ children }: { children: ReactNode }) {
  const { team } = useAppData();
  // Mock the signed-in user as the first team member (an Administrator).
  const [currentUserId, setCurrentUserId] = useState<string>(team[0]?.id ?? "");

  const currentUser =
    team.find((m) => m.id === currentUserId) ?? team[0] ?? FALLBACK_USER;
  const role = currentUser.role;
  const pageAccess = currentUser.pageAccess;

  // A nav page is gated by both the role AND any explicit per-member grant.
  const navAllowed = useCallback(
    (feature: Feature) =>
      !(NAV_FEATURES.includes(feature) && pageAccess && !pageAccess.includes(feature)),
    [pageAccess],
  );

  const hasAccess = useCallback(
    (feature: Feature) => Boolean(MATRIX[role][feature]) && navAllowed(feature),
    [role, navAllowed],
  );

  const canEdit = useCallback(
    (feature: Feature) => MATRIX[role][feature] === "full" && navAllowed(feature),
    [role, navAllowed],
  );

  const value = useMemo(
    () => ({ currentUser, role, setCurrentUserId, hasAccess, canEdit }),
    [currentUser, role, hasAccess, canEdit],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return ctx;
}

/** Access level for the permissions matrix view (T105). */
export function accessLevel(role: Role, feature: Feature): Access | "none" {
  return MATRIX[role][feature] ?? "none";
}

/** Whether a role can access a feature at all (used for grantable pages). */
export function roleCanAccess(role: Role, feature: Feature): boolean {
  return Boolean(MATRIX[role][feature]);
}
