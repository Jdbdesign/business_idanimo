import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, UserPlus, Users } from "lucide-react";
import { usePageTitle, useShell } from "@/components/shell/AppShell";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { BankChips } from "@/components/ui/BankChips";
import { ScoreText, RiskIndicator } from "@/components/ui/ScoreText";
import { EmptyState } from "@/components/ui/EmptyState";
import { InviteBorrowerModal } from "@/components/borrowers/InviteBorrowerModal";
import { useAppData } from "@/store/AppData";
import { useRole } from "@/hooks/useRole";
import { useMockLoading } from "@/hooks/useMockLoading";
import { statusToBadge } from "@/lib/status";
import { formatDate } from "@/lib/format";
import type { Borrower, BorrowerStatus, RiskLevel } from "@/types";

const STATUSES: (BorrowerStatus | "All")[] = [
  "All",
  "Invited",
  "Registered",
  "KYC In Progress",
  "Documents Pending",
  "Analysis Running",
  "Analysis Complete",
];
const RISKS: (RiskLevel | "All")[] = ["All", "High", "Medium", "Low", "Pending"];

const selectClass =
  "h-9 rounded-sm border border-border bg-white px-2 text-sm text-text-primary focus:border-brand-primary";

export function BorrowerList() {
  usePageTitle("Borrowers");
  const navigate = useNavigate();
  const { borrowers } = useAppData();
  const { canEdit } = useRole();
  const { search, setSearch } = useShell();
  const loading = useMockLoading();

  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");
  const [risk, setRisk] = useState<(typeof RISKS)[number]>("All");
  const [bank, setBank] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const banks = useMemo(
    () => ["All", ...Array.from(new Set(borrowers.flatMap((b) => b.banks)))],
    [borrowers],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return borrowers.filter((b) => {
      if (q && !`${b.name} ${b.email}`.toLowerCase().includes(q)) return false;
      if (status !== "All" && b.status !== status) return false;
      if (risk !== "All" && b.riskLevel !== risk) return false;
      if (bank !== "All" && !b.banks.includes(bank)) return false;
      if (fromDate && b.lastUpdated < fromDate) return false;
      return true;
    });
  }, [borrowers, search, status, risk, bank, fromDate]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = filtered.slice(
    safePage * pageSize,
    safePage * pageSize + pageSize,
  );

  const columns: Column<Borrower>[] = [
    {
      key: "name",
      header: "Borrower",
      render: (b) => (
        <div className="flex items-center gap-3">
          <Avatar name={b.name} size={32} />
          <div className="min-w-0">
            <p className="font-medium text-text-primary">{b.name}</p>
            <p className="text-xs text-text-secondary">{b.email}</p>
          </div>
        </div>
      ),
      sortValue: (b) => b.name,
    },
    {
      key: "status",
      header: "Status",
      render: (b) => <Badge variant={statusToBadge(b.status)} />,
    },
    {
      key: "risk",
      header: "Risk Level",
      render: (b) => <RiskIndicator level={b.riskLevel} />,
    },
    {
      key: "score",
      header: "Score",
      align: "right",
      render: (b) => <ScoreText score={b.idanimoScore} />,
      sortValue: (b) => b.idanimoScore ?? -1,
    },
    {
      key: "banks",
      header: "Banks",
      render: (b) => <BankChips banks={b.banks} />,
    },
    {
      key: "statements",
      header: "Statements",
      align: "right",
      render: (b) => <span className="font-data text-sm">{b.statementCount}</span>,
      sortValue: (b) => b.statementCount,
    },
    {
      key: "updated",
      header: "Last Updated",
      render: (b) => (
        <span className="text-text-secondary">{formatDate(b.lastUpdated)}</span>
      ),
      sortValue: (b) => b.lastUpdated,
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (b) => (
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/borrowers/${b.id}`);
          }}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="p-6 lg:p-8">
      {/* Filter bar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or account..."
            aria-label="Search borrowers"
            className="h-9 w-72 rounded-sm border border-border bg-white pl-9 pr-3 text-sm focus:border-brand-primary"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as BorrowerStatus | "All")}
          aria-label="Filter by status"
          className={selectClass}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s === "All" ? "All statuses" : s}
            </option>
          ))}
        </select>

        <select
          value={risk}
          onChange={(e) => setRisk(e.target.value as RiskLevel | "All")}
          aria-label="Filter by risk level"
          className={selectClass}
        >
          {RISKS.map((r) => (
            <option key={r} value={r}>
              {r === "All" ? "All risk levels" : r}
            </option>
          ))}
        </select>

        <select
          value={bank}
          onChange={(e) => setBank(e.target.value)}
          aria-label="Filter by bank"
          className={selectClass}
        >
          {banks.map((b) => (
            <option key={b} value={b}>
              {b === "All" ? "All banks" : b}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          aria-label="Updated on or after"
          className={selectClass}
        />

        {canEdit("invite") && (
          <Button
            variant="accent"
            className="ml-auto"
            onClick={() => setInviteOpen(true)}
          >
            <UserPlus size={16} aria-hidden="true" />
            Invite Borrower
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={pageRows}
        loading={loading}
        rowKey={(b) => b.id}
        onRowClick={(b) => navigate(`/borrowers/${b.id}`)}
        emptyState={
          <EmptyState
            icon={Users}
            heading="No borrowers yet"
            subtext="Start by sending your first invitation."
            ctaLabel={canEdit("invite") ? "Invite Borrower" : undefined}
            onCta={canEdit("invite") ? () => setInviteOpen(true) : undefined}
          />
        }
      />

      {/* Pagination */}
      {!loading && filtered.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(0);
              }}
              aria-label="Rows per page"
              className={selectClass}
            >
              {[10, 25, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <span>
              Showing {safePage * pageSize + 1}-
              {Math.min((safePage + 1) * pageSize, filtered.length)} of{" "}
              {filtered.length}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage >= pageCount - 1}
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <InviteBorrowerModal open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}
