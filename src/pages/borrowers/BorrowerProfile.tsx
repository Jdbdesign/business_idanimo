import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ShieldCheck,
  ShieldAlert,
  FileText,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { usePageTitle, useRightPanel } from "@/components/shell/AppShell";
import {
  TabsRoot,
  TabsList,
  TabTrigger,
  TabsContent,
} from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { KycTracker } from "@/components/borrowers/KycTracker";
import { DocumentRow } from "@/components/borrowers/DocumentRow";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { QuickActionsPanel } from "@/components/borrowers/QuickActionsPanel";
import { RequestDocumentsModal } from "@/components/borrowers/RequestDocumentsModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useAppData } from "@/store/AppData";
import { statusToBadge } from "@/lib/status";
import { formatDate } from "@/lib/format";

export function BorrowerProfile() {
  const { borrowerId } = useParams();
  const navigate = useNavigate();
  const { borrowers, removeBorrower } = useAppData();
  const borrower = borrowers.find((b) => b.id === borrowerId);

  usePageTitle(borrower ? borrower.name : "Borrower");

  const [requestOpen, setRequestOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);

  useRightPanel(
    borrower ? (
      <QuickActionsPanel
        borrower={borrower}
        onRequestDocuments={() => setRequestOpen(true)}
        onRemove={() => setRemoveOpen(true)}
      />
    ) : null,
    [borrower?.id],
  );

  if (!borrower) {
    return (
      <div className="p-8">
        <EmptyState
          icon={FileText}
          heading="Borrower not found"
          subtext="This borrower may have been removed."
          ctaLabel="Back to borrowers"
          onCta={() => navigate("/borrowers")}
        />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Avatar name={borrower.name} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-xl font-bold text-text-primary">
              {borrower.name}
            </h1>
            <Badge variant={statusToBadge(borrower.status)} />
          </div>
          <p className="mt-0.5 text-sm text-text-secondary">{borrower.email}</p>
          <p className="mt-1 text-xs text-text-secondary">
            Invited {formatDate(borrower.invitedAt)} by {borrower.invitedBy}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <TabsRoot defaultValue="overview" className="mt-6">
        <TabsList>
          <TabTrigger value="overview">Overview</TabTrigger>
          <TabTrigger value="documents">Documents</TabTrigger>
          <TabTrigger value="analysis">Analysis</TabTrigger>
          <TabTrigger value="activity">Activity Log</TabTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="pt-6 focus-visible:outline-none">
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-md border border-border bg-white p-5 shadow-card">
              <h2 className="mb-4 font-display text-md font-bold text-text-primary">
                Identity
              </h2>
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-text-secondary">Name</dt>
                  <dd className="text-text-primary">{borrower.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-secondary">Email</dt>
                  <dd className="text-text-primary">{borrower.email}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-secondary">Phone</dt>
                  <dd className="text-text-primary">
                    {borrower.phone ?? "Not provided"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-text-secondary">BVN status</dt>
                  <dd>
                    {borrower.bvnVerified ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                        <ShieldCheck size={15} aria-hidden="true" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary">
                        <ShieldAlert size={15} aria-hidden="true" />
                        Unverified
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-border pt-4">
                <h3 className="mb-3 text-sm font-medium text-text-primary">
                  KYC status
                </h3>
                <KycTracker steps={borrower.kyc} />
              </div>
            </section>

            <section className="rounded-md border border-border bg-white p-5 shadow-card">
              <h2 className="mb-4 font-display text-md font-bold text-text-primary">
                Financial documents
              </h2>
              {borrower.documents.length === 0 ? (
                <EmptyState
                  icon={FileText}
                  heading="No documents yet"
                  subtext="Documents the borrower uploads will appear here."
                />
              ) : (
                <div className="flex flex-col gap-2.5">
                  {borrower.documents.map((doc) => (
                    <DocumentRow key={doc.id} doc={doc} onDelete={() => {}} />
                  ))}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setRequestOpen(true)}
              >
                Request additional documents
              </Button>
            </section>
          </div>
        </TabsContent>

        {/* Documents */}
        <TabsContent value="documents" className="pt-6 focus-visible:outline-none">
          {borrower.documents.length === 0 ? (
            <div className="rounded-md border border-border bg-white shadow-card">
              <EmptyState
                icon={FileText}
                heading="No documents uploaded"
                subtext="Once the borrower submits statements they will be listed here."
                ctaLabel="Request documents"
                onCta={() => setRequestOpen(true)}
              />
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {borrower.documents.map((doc) => (
                <DocumentRow key={doc.id} doc={doc} onDelete={() => {}} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Analysis */}
        <TabsContent value="analysis" className="pt-6 focus-visible:outline-none">
          <div className="rounded-md border border-border bg-white p-8 text-center shadow-card">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
              <BarChart3 size={22} aria-hidden="true" />
            </span>
            {borrower.reportId ? (
              <>
                <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
                  Analysis ready
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Open the Financial Intelligence Workspace to explore the full
                  report.
                </p>
                <Button
                  className="mt-5"
                  onClick={() =>
                    navigate(`/borrowers/${borrower.id}/workspace`)
                  }
                >
                  Open workspace
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </>
            ) : (
              <>
                <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
                  No analysis yet
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Run a new analysis once the borrower's documents are in.
                </p>
                <Button
                  className="mt-5"
                  onClick={() => navigate(`/borrowers/${borrower.id}/analyzing`)}
                >
                  Run new analysis
                </Button>
              </>
            )}
          </div>
        </TabsContent>

        {/* Activity log */}
        <TabsContent value="activity" className="pt-6 focus-visible:outline-none">
          <div className="rounded-md border border-border bg-white p-6 shadow-card">
            {borrower.activity.length === 0 ? (
              <EmptyState
                icon={FileText}
                heading="No activity yet"
                subtext="Events for this borrower will be recorded here."
              />
            ) : (
              <ActivityFeed
                events={[...borrower.activity].sort((a, b) =>
                  b.timestamp.localeCompare(a.timestamp),
                )}
              />
            )}
          </div>
        </TabsContent>
      </TabsRoot>

      <RequestDocumentsModal
        open={requestOpen}
        onOpenChange={setRequestOpen}
        borrowerName={borrower.name}
      />
      <ConfirmDialog
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        title="Remove borrower"
        description={`This permanently removes ${borrower.name} and all associated analysis data. This cannot be undone.`}
        confirmLabel="Remove borrower"
        confirmWord="REMOVE"
        onConfirm={() => {
          removeBorrower(borrower.id);
          navigate("/borrowers");
        }}
      />
    </div>
  );
}
