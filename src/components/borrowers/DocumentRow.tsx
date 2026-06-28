import { FileText, Download, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { BorrowerDocument } from "@/types";

interface DocumentRowProps {
  doc: BorrowerDocument;
  onDelete?: () => void;
}

export function DocumentRow({ doc, onDelete }: DocumentRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border bg-white px-4 py-3">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
        <FileText size={17} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text-primary">
          {doc.name}
        </p>
        <p className="text-xs text-text-secondary">
          {formatDate(doc.uploadedAt)} · {(doc.sizeKb / 1024).toFixed(1)} MB
        </p>
      </div>
      <button
        type="button"
        aria-label={`Download ${doc.name}`}
        className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
      >
        <Download size={16} aria-hidden="true" />
      </button>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${doc.name}`}
          className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle hover:text-destructive"
        >
          <Trash2 size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
