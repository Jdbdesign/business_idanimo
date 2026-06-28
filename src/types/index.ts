// Domain model for Business Idanimo. All data is mock/static (see src/data/mock.ts)
// except the Borrower Intelligence Chat which calls the Anthropic API.

// ---------------------------------------------------------------------------
// Roles & access
// ---------------------------------------------------------------------------

export type Role =
  | "Administrator"
  | "Credit Officer"
  | "Analyst"
  | "Auditor"
  | "Viewer";

export type Feature =
  | "overview"
  | "borrowers"
  | "borrower-data"
  | "invitations"
  | "team"
  | "configuration"
  | "api-keys"
  | "billing"
  | "workspace"
  | "classified-transactions"
  | "statement-integrity"
  | "invite"
  | "delete";

// ---------------------------------------------------------------------------
// Institution
// ---------------------------------------------------------------------------

export interface Institution {
  legalName: string;
  industry: string;
  website: string;
  country: string;
  phone: string;
  logoUrl?: string;
  customerSegments: string[];
  lendingProducts: string[];
  riskAppetite: number; // 0 (Conservative) - 4 (Aggressive), 5 notches
  loanSizeMin: number;
  loanSizeMax: number;
  branding?: {
    primaryColor: string;
    senderName: string;
    headerLogoUrl?: string;
  };
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export type TeamMemberStatus = "Active" | "Invited" | "Suspended";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  dateJoined: string; // ISO
  lastActive: string; // ISO
  status: TeamMemberStatus;
  /**
   * Explicit set of dashboard pages this member can open, granted by an admin
   * on invite. When undefined, the member sees every page their role allows.
   * Restricts (never expands) beyond the role's permissions.
   */
  pageAccess?: Feature[];
}

// ---------------------------------------------------------------------------
// Risk gates
// ---------------------------------------------------------------------------

export type GateSeverity = "Low" | "Medium" | "High";

export interface RiskGate {
  id: string;
  name: string;
  description: string;
  severity: GateSeverity;
  enabled: boolean;
  custom?: boolean;
  threshold?: string;
}

// ---------------------------------------------------------------------------
// Borrowers
// ---------------------------------------------------------------------------

export type BorrowerStatus =
  | "Invited"
  | "Registered"
  | "KYC In Progress"
  | "Documents Pending"
  | "Analysis Running"
  | "Analysis Complete";

export type RiskLevel = "High" | "Medium" | "Low" | "Pending";

export interface BorrowerDocument {
  id: string;
  name: string;
  type: "statement" | "investment" | "asset" | "other";
  bank?: string;
  period?: string;
  uploadedAt: string; // ISO
  sizeKb: number;
}

export interface ActivityEvent {
  id: string;
  type:
    | "invitation"
    | "registration"
    | "document"
    | "analysis-started"
    | "analysis-complete"
    | "risk-flag"
    | "team"
    | "message";
  description: string;
  timestamp: string; // ISO
  status?: BadgeVariant;
}

export interface KycStep {
  label: string;
  status: "complete" | "current" | "pending";
}

export interface Borrower {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: BorrowerStatus;
  riskLevel: RiskLevel;
  idanimoScore: number | null; // null until analysed
  banks: string[]; // abbreviations e.g. GTB, ACCESS
  statementCount: number;
  invitedAt: string; // ISO
  invitedBy: string;
  lastUpdated: string; // ISO
  loanReference?: string;
  bvnVerified: boolean;
  kyc: KycStep[];
  documents: BorrowerDocument[];
  activity: ActivityEvent[];
  reportId?: string; // links to AnalysisReport
}

// ---------------------------------------------------------------------------
// Badges
// ---------------------------------------------------------------------------

export type BadgeVariant =
  | "complete"
  | "running"
  | "pending"
  | "failed"
  | "invited"
  | "registered"
  | "kyc"
  | "documents"
  | "analysis"
  | "high-risk"
  | "medium-risk"
  | "low-risk";

// ---------------------------------------------------------------------------
// Analysis report
// ---------------------------------------------------------------------------

export interface ScoreData {
  idanimo: number; // 0-850
  idanimoLabel: string; // High Risk / Medium Risk / Low Risk / Trusted
  bureau: number | null; // 0-850, null if not available
  bureauSource: string;
  affordabilityMonthly: number; // naira
  confidence: number; // 0-100
}

export interface ScoringDimension {
  label: string;
  score: number; // 0-100
  interpretation: string;
}

export interface RiskFlagItem {
  id: string;
  label: string;
  severity: "high" | "medium" | "low";
  explanation: string;
  recommendation: string;
  triggeringTransactionIds: string[];
}

export type TransactionType = "Credit" | "Debit";

export interface Transaction {
  id: string; // TRX id, mono font
  date: string; // ISO
  description: string;
  counterparty: string;
  category: string;
  subCategory: string;
  type: TransactionType;
  amount: number;
  balanceAfter: number;
  confidence: number; // 0-100
  status: "Classified" | "Review" | "Unverified";
  flagged: boolean;
  // expandable metadata
  channel: string;
  reference: string;
  narration: string;
  timestamp: string; // ISO with time
  classificationReasoning: string;
}

export type IncomeClassification =
  | "Salary"
  | "Business"
  | "Transfer"
  | "Investment"
  | "Unknown";

export interface IncomeSource {
  id: string;
  name: string;
  classification: IncomeClassification;
  regularity: string;
  monthlyAverage: number;
  total: number;
  confidence: number;
  transactionIds: string[];
}

export interface ExpenseCategory {
  id: string;
  name: string;
  classification: string;
  regularity: string;
  monthlyAverage: number;
  total: number;
  confidence: number;
  transactionIds: string[];
}

export interface Counterparty {
  name: string;
  transactionCount: number;
  totalAmount: number;
  category: string;
  riskSignal: boolean;
}

export interface RecurringObligation {
  id: string;
  name: string;
  monthlyAmount: number;
  confidence: number;
  history: number[]; // last 6 months
}

export interface MonthlyIncomePoint {
  month: string; // e.g. "Jan"
  salary: number;
  business: number;
  investment: number;
  transfer: number;
}

export interface MonthlySpendPoint {
  month: string;
  [category: string]: number | string;
}

export interface CashFlowRow {
  month: string;
  opening: number;
  inflow: number;
  outflow: number;
  net: number;
  closing: number;
}

export interface IntegrityCheck {
  label: string;
  passed: boolean;
}

export interface StatementIntegrity {
  id: string;
  bank: string;
  period: string;
  fileName: string;
  uploadedAt: string;
  integrityScore: number; // 0-100
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  checks: IntegrityCheck[];
  notes: string;
  findings: string[]; // anomalies, shown when high-risk
}

export interface TraceNode {
  id: string;
  label: string;
  nodeType: "primary" | "income" | "outflow" | "circular" | "unknown";
  totalFlow: number;
  transactionCount: number;
}

export interface TraceEdge {
  source: string;
  target: string;
  amount: number;
  transactionCount: number;
}

export interface TraceSummary {
  uniqueCounterparties: number;
  circularTransfers: number;
  normalisedIncome: number;
  hiddenObligations: number;
}

export interface RiskGateEvaluation {
  gate: string;
  triggered: boolean;
  triggeredValue: string;
  threshold: string;
  severity: GateSeverity | "-";
}

export interface EvidenceSection {
  title: string;
  items: string[];
}

export interface Recommendation {
  decision:
    | "Approve"
    | "Approve with Conditions"
    | "Decline"
    | "Request Additional Information";
  confidence: number;
  reasoning: string[];
  gates: RiskGateEvaluation[];
  evidence: EvidenceSection[];
}

export interface KeyMetrics {
  avgMonthlyIncome: number;
  avgMonthlySpend: number;
  closingBalance: number;
  debtServiceRatio: number; // percent
  savingsRate: number; // percent
}

export interface AnalysisReport {
  id: string;
  borrowerId: string;
  borrowerName: string;
  periodStart: string; // ISO
  periodEnd: string; // ISO
  statementCount: number;
  scores: ScoreData;
  insight: string[]; // bullet points
  insightExtra: string[]; // shown on expand
  keyMetrics: KeyMetrics;
  dimensions: ScoringDimension[];
  riskFlags: RiskFlagItem[];
  incomeSources: IncomeSource[];
  monthlyIncome: MonthlyIncomePoint[];
  incomeClassification: { name: string; value: number }[];
  incomeCallout: string;
  expenseCategories: ExpenseCategory[];
  monthlySpend: MonthlySpendPoint[];
  spendCategories: string[]; // keys present in monthlySpend
  topCounterparties: Counterparty[];
  recurringObligations: RecurringObligation[];
  cashFlow: CashFlowRow[];
  liquidity: {
    daysInNegative: number;
    overdraftUtilisation: number;
    avgDaysToNearZero: number;
  };
  transactions: Transaction[];
  traceNodes: TraceNode[];
  traceEdges: TraceEdge[];
  traceSummary: TraceSummary;
  statements: StatementIntegrity[];
  recommendation: Recommendation;
}

// ---------------------------------------------------------------------------
// Misc UI
// ---------------------------------------------------------------------------

export interface Notification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: ActivityEvent["type"];
}

export interface ApiKey {
  id: string;
  name: string;
  environment: "live" | "test";
  createdAt: string;
  lastUsedAt: string | null;
  maskedKey: string;
  fullKey: string;
  permissions: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
}
