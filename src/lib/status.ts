import type { BadgeVariant, BorrowerStatus } from "@/types";

export function statusToBadge(status: BorrowerStatus): BadgeVariant {
  switch (status) {
    case "Invited":
      return "invited";
    case "Registered":
      return "registered";
    case "KYC In Progress":
      return "kyc";
    case "Documents Pending":
      return "documents";
    case "Analysis Running":
      return "analysis";
    case "Analysis Complete":
      return "complete";
  }
}
