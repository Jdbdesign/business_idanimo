import type { Feature } from "@/types";

// The dashboard pages that appear in the sidebar. An admin can grant any
// subset of these (within a member's role) when inviting a team member.
export const NAV_PAGES: { feature: Feature; label: string }[] = [
  { feature: "overview", label: "Overview" },
  { feature: "borrowers", label: "Borrowers" },
  { feature: "invitations", label: "Invitations" },
  { feature: "team", label: "Team" },
  { feature: "configuration", label: "Configuration" },
  { feature: "api-keys", label: "API Keys" },
  { feature: "billing", label: "Billing" },
];

export const NAV_FEATURES: Feature[] = NAV_PAGES.map((p) => p.feature);
