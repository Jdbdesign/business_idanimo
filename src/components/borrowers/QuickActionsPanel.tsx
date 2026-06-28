import { useNavigate } from "react-router-dom";
import {
  PlayCircle,
  FileUp,
  Download,
  MessageSquare,
  Trash2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { useRole } from "@/hooks/useRole";
import { downloadMockReport } from "@/lib/download";
import type { Borrower } from "@/types";

interface QuickActionsPanelProps {
  borrower: Borrower;
  onRequestDocuments: () => void;
  onRemove: () => void;
}

export function QuickActionsPanel({
  borrower,
  onRequestDocuments,
  onRemove,
}: QuickActionsPanelProps) {
  const navigate = useNavigate();
  const { canEdit } = useRole();

  return (
    <div className="p-5">
      <h2 className="mb-4 font-display text-md font-bold text-text-primary">
        Quick actions
      </h2>

      <div className="flex flex-col gap-2.5">
        <Button
          className="w-full justify-start"
          onClick={() => navigate(`/borrowers/${borrower.id}/analyzing`)}
        >
          <PlayCircle size={16} aria-hidden="true" />
          Run new analysis
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={onRequestDocuments}
        >
          <FileUp size={16} aria-hidden="true" />
          Request documents
        </Button>

        <Dropdown
          align="start"
          trigger={
            <Button variant="outline" className="w-full justify-between">
              <span className="flex items-center gap-2">
                <Download size={16} aria-hidden="true" />
                Download report
              </span>
              <ChevronDown size={15} aria-hidden="true" />
            </Button>
          }
        >
          <DropdownItem
            onSelect={() => downloadMockReport(borrower.name, "pdf")}
          >
            Export as PDF
          </DropdownItem>
          <DropdownItem
            onSelect={() => downloadMockReport(borrower.name, "xlsx")}
          >
            Export as Excel
          </DropdownItem>
        </Dropdown>

        <Button variant="outline" className="w-full justify-start">
          <MessageSquare size={16} aria-hidden="true" />
          Send message
        </Button>
      </div>

      {canEdit("delete") && (
        <div className="mt-6 border-t border-border pt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-text-secondary">
            Danger zone
          </p>
          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-2 text-sm font-medium text-destructive hover:underline"
          >
            <Trash2 size={15} aria-hidden="true" />
            Remove borrower
          </button>
        </div>
      )}
    </div>
  );
}
