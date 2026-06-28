import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, UserPlus, RefreshCw, X } from "lucide-react";
import { usePageTitle } from "@/components/shell/AppShell";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { InviteBorrowerModal } from "@/components/borrowers/InviteBorrowerModal";
import { useAppData } from "@/store/AppData";
import { useRole } from "@/hooks/useRole";
import { formatDate } from "@/lib/format";

export function Invitations() {
  usePageTitle("Invitations");
  const navigate = useNavigate();
  const { borrowers } = useAppData();
  const { canEdit } = useRole();
  const [inviteOpen, setInviteOpen] = useState(false);

  // Borrowers who have not yet completed onboarding count as open invitations.
  const pending = borrowers.filter((b) =>
    ["Invited", "Registered", "KYC In Progress", "Documents Pending"].includes(
      b.status,
    ),
  );

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-text-secondary">
          {pending.length} open borrower invitation
          {pending.length === 1 ? "" : "s"}
        </p>
        {canEdit("invite") && (
          <Button variant="accent" onClick={() => setInviteOpen(true)}>
            <UserPlus size={16} aria-hidden="true" />
            Invite Borrower
          </Button>
        )}
      </div>

      {pending.length === 0 ? (
        <div className="rounded-md border border-border bg-white shadow-card">
          <EmptyState
            icon={Mail}
            heading="No open invitations"
            subtext="Invitations awaiting borrower action will appear here."
            ctaLabel={canEdit("invite") ? "Invite Borrower" : undefined}
            onCta={canEdit("invite") ? () => setInviteOpen(true) : undefined}
          />
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {pending.map((b) => (
            <li
              key={b.id}
              className="flex items-center gap-3 rounded-md border border-border bg-white p-4 shadow-card"
            >
              <Avatar name={b.name} size={40} />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">{b.name}</p>
                <p className="text-xs text-text-secondary">{b.email}</p>
              </div>
              <Badge
                variant={
                  b.status === "Invited"
                    ? "invited"
                    : b.status === "Registered"
                      ? "registered"
                      : b.status === "KYC In Progress"
                        ? "kyc"
                        : "documents"
                }
              />
              <span className="hidden text-sm text-text-secondary md:inline">
                Sent {formatDate(b.invitedAt)}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/borrowers/${b.id}`)}
                >
                  View
                </Button>
                <Button variant="ghost" size="sm" aria-label="Resend invitation">
                  <RefreshCw size={14} aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="sm" aria-label="Cancel invitation">
                  <X size={14} aria-hidden="true" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <InviteBorrowerModal open={inviteOpen} onOpenChange={setInviteOpen} />
    </div>
  );
}
