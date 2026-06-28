import { useNavigate } from "react-router-dom";
import { Inbox } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { BankChips } from "@/components/ui/BankChips";
import { ScoreText, RiskIndicator } from "@/components/ui/ScoreText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { statusToBadge } from "@/lib/status";
import { formatDate } from "@/lib/format";
import type { Borrower } from "@/types";

interface RecentAnalysesTableProps {
  borrowers: Borrower[];
  loading?: boolean;
}

export function RecentAnalysesTable({
  borrowers,
  loading,
}: RecentAnalysesTableProps) {
  const navigate = useNavigate();

  const columns: Column<Borrower>[] = [
    {
      key: "name",
      header: "Borrower",
      render: (b) => (
        <span className="font-medium text-text-primary">{b.name}</span>
      ),
      sortValue: (b) => b.name,
    },
    {
      key: "banks",
      header: "Bank",
      render: (b) => <BankChips banks={b.banks} />,
    },
    {
      key: "score",
      header: "Idanimo Score",
      render: (b) => <ScoreText score={b.idanimoScore} />,
      sortValue: (b) => b.idanimoScore ?? -1,
      align: "right",
    },
    {
      key: "risk",
      header: "Risk Level",
      render: (b) => <RiskIndicator level={b.riskLevel} />,
    },
    {
      key: "status",
      header: "Status",
      render: (b) => <Badge variant={statusToBadge(b.status)} />,
    },
    {
      key: "date",
      header: "Date",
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
            navigate(
              b.reportId
                ? `/borrowers/${b.id}/workspace`
                : `/borrowers/${b.id}`,
            );
          }}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={borrowers}
      loading={loading}
      rowKey={(b) => b.id}
      onRowClick={(b) => navigate(`/borrowers/${b.id}`)}
      emptyState={
        <EmptyState
          icon={Inbox}
          heading="No analyses yet"
          subtext="Completed borrower analyses will appear here."
        />
      }
    />
  );
}
