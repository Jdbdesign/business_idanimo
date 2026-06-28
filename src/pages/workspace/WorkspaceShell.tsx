import { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Download, Share2, BarChart3 } from "lucide-react";
import { usePageTitle, useRightPanel } from "@/components/shell/AppShell";
import {
  TabsRoot,
  TabsList,
  TabTrigger,
  TabsContent,
} from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { BorrowerChat } from "@/components/workspace/BorrowerChat";
import { useAppData } from "@/store/AppData";
import { reports } from "@/data/mock";
import { formatDate } from "@/lib/format";
import { chipColor } from "@/lib/format";
import { downloadMockReport } from "@/lib/download";

import { ExecutiveSummary } from "./tabs/ExecutiveSummary";
import { IncomeAnalysis } from "./tabs/IncomeAnalysis";
import { ExpenseAnalysis } from "./tabs/ExpenseAnalysis";
import { CashFlow } from "./tabs/CashFlow";
import { TransactionTrace } from "./tabs/TransactionTrace";
import { StatementIntegrity } from "./tabs/StatementIntegrity";
import { ClassifiedTransactions } from "./tabs/ClassifiedTransactions";
import { AIRecommendation } from "./tabs/AIRecommendation";

const TABS = [
  { value: "summary", label: "Executive Summary" },
  { value: "income", label: "Income Analysis" },
  { value: "expense", label: "Expense Analysis" },
  { value: "cashflow", label: "Cash Flow" },
  { value: "trace", label: "Transaction Trace" },
  { value: "integrity", label: "Statement Integrity" },
  { value: "transactions", label: "Classified Transactions" },
  { value: "recommendation", label: "AI Recommendation" },
];

export function WorkspaceShell() {
  const { borrowerId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { borrowers } = useAppData();
  const borrower = borrowers.find((b) => b.id === borrowerId);
  const report = borrower?.reportId ? reports[borrower.reportId] : undefined;

  usePageTitle(borrower ? `${borrower.name} - Analysis` : "Workspace");

  // Tabs are synced to the URL hash so views are deep-linkable.
  const hashTab = location.hash.replace("#", "");
  const validTab = TABS.some((t) => t.value === hashTab) ? hashTab : "summary";

  // Multi-statement bank filter (T054)
  const [bankFilter, setBankFilter] = useState<string>("all");

  useRightPanel(report ? <BorrowerChat report={report} /> : null, [
    report?.id,
  ]);

  if (!borrower || !report) {
    return (
      <div className="p-8">
        <div className="rounded-md border border-border bg-white shadow-card">
          <EmptyState
            icon={BarChart3}
            heading="No analysis available"
            subtext="Run an analysis for this borrower to generate the intelligence workspace."
            ctaLabel="Back to borrower"
            onCta={() => navigate(`/borrowers/${borrowerId}`)}
          />
        </div>
      </div>
    );
  }

  const banks = Array.from(new Set(report.statements.map((s) => s.bank)));

  return (
    <div className="flex flex-col">
      <TabsRoot
        value={validTab}
        onValueChange={(v) => navigate(`#${v}`, { replace: true })}
      >
        {/* Sub-navigation tabs */}
        <div className="sticky top-0 z-10 bg-bg-subtle px-6 pt-4 lg:px-8">
          <TabsList variant="scroll">
            {TABS.map((t) => (
              <TabTrigger key={t.value} value={t.value}>
                {t.label}
              </TabTrigger>
            ))}
          </TabsList>
        </div>

        {/* Report context bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-border bg-white px-6 py-3 lg:px-8">
          <div>
            <p className="text-sm font-medium text-text-primary">
              {report.borrowerName} - {formatDate(report.periodStart)} to{" "}
              {formatDate(report.periodEnd)}
            </p>
            <p className="text-xs text-text-secondary">
              {report.statementCount} statements analysed
            </p>
          </div>

          {/* Multi-statement bank selector (only when more than one) */}
          {banks.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setBankFilter("all")}
                className={[
                  "rounded-full border px-2.5 py-1 text-xs font-medium",
                  bankFilter === "all"
                    ? "border-brand-primary bg-brand-primary text-text-inverse"
                    : "border-border bg-white text-text-secondary hover:border-brand-primary/50",
                ].join(" ")}
              >
                All banks
              </button>
              {banks.map((bank) => {
                const active = bankFilter === bank;
                return (
                  <button
                    key={bank}
                    type="button"
                    onClick={() => setBankFilter(bank)}
                    className="rounded-full border px-2.5 py-1 font-data text-xs font-medium"
                    style={
                      active
                        ? {
                            color: "#fff",
                            backgroundColor: chipColor(bank),
                            borderColor: chipColor(bank),
                          }
                        : {
                            color: chipColor(bank),
                            backgroundColor: `color-mix(in srgb, ${chipColor(bank)} 12%, white)`,
                            borderColor: `color-mix(in srgb, ${chipColor(bank)} 30%, white)`,
                          }
                    }
                  >
                    {bank}
                  </button>
                );
              })}
            </div>
          )}

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => downloadMockReport(report.borrowerName, "pdf")}
            >
              <Download size={15} aria-hidden="true" />
              Download Report
            </Button>
            <Button variant="outline" size="sm">
              <Share2 size={15} aria-hidden="true" />
              Share
            </Button>
          </div>
        </div>

        {/* Tab content */}
        <div className="p-6 lg:p-8">
          <TabsContent value="summary" className="focus-visible:outline-none">
            <ExecutiveSummary report={report} />
          </TabsContent>
          <TabsContent value="income" className="focus-visible:outline-none">
            <IncomeAnalysis report={report} />
          </TabsContent>
          <TabsContent value="expense" className="focus-visible:outline-none">
            <ExpenseAnalysis report={report} />
          </TabsContent>
          <TabsContent value="cashflow" className="focus-visible:outline-none">
            <CashFlow report={report} />
          </TabsContent>
          <TabsContent value="trace" className="focus-visible:outline-none">
            <TransactionTrace report={report} />
          </TabsContent>
          <TabsContent value="integrity" className="focus-visible:outline-none">
            <StatementIntegrity report={report} />
          </TabsContent>
          <TabsContent
            value="transactions"
            className="focus-visible:outline-none"
          >
            <ClassifiedTransactions report={report} />
          </TabsContent>
          <TabsContent
            value="recommendation"
            className="focus-visible:outline-none"
          >
            <AIRecommendation report={report} />
          </TabsContent>
        </div>
      </TabsRoot>
    </div>
  );
}
