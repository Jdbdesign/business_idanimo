import type { RiskGate, Role } from "@/types";

export interface TeamInvite {
  email: string;
  role: Role;
}

export interface WizardData {
  // Step 1 - Organisation profile
  legalName: string;
  industry: string;
  website: string;
  country: string;
  phone: string;
  logo: string | null;
  // Step 2 - Business context
  segments: string[];
  products: string[];
  riskAppetite: number; // 0-4
  loanMin: string; // raw digits
  loanMax: string;
  // Step 3 - Risk gates
  gates: RiskGate[];
  // Step 4 - Invite team
  invites: TeamInvite[];
}

export interface StepProps {
  data: WizardData;
  update: (patch: Partial<WizardData>) => void;
}

export const CUSTOMER_SEGMENTS = [
  "Salary Earners",
  "Self-employed",
  "SME Owners",
  "Students",
  "All Segments",
];

export const LENDING_PRODUCTS = [
  "Personal Loans",
  "Business Loans",
  "BNPL",
  "Invoice Financing",
  "Mortgage",
  "Microfinance",
];

export const RISK_APPETITE_LABELS = [
  "Conservative",
  "Cautious",
  "Balanced",
  "Growth",
  "Aggressive",
];
