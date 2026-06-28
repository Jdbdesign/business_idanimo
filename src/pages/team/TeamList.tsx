import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  MoreVertical,
  ShieldX,
  Trash2,
  UserCheck,
  Users,
  SlidersHorizontal,
} from "lucide-react";
import { usePageTitle } from "@/components/shell/AppShell";
import { EmptyState } from "@/components/ui/EmptyState";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/Dropdown";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { InviteMemberModal } from "@/components/team/InviteMemberModal";
import { ManagePageAccessModal } from "@/components/team/ManagePageAccessModal";
import { useAppData } from "@/store/AppData";
import { useMockLoading } from "@/hooks/useMockLoading";
import { ALL_ROLES } from "@/hooks/useRole";
import { NAV_PAGES } from "@/lib/navPages";
import { roleCanAccess } from "@/hooks/useRole";
import { SkeletonRow } from "@/components/ui/Skeleton";
import { formatDate, timeAgo } from "@/lib/format";
import type { Role, TeamMember } from "@/types";

// A compact summary of which dashboard pages a member can open.
function pageAccessSummary(member: TeamMember): string {
  const grantable = NAV_PAGES.filter((p) =>
    roleCanAccess(member.role, p.feature),
  );
  if (grantable.length === 0) return "None";
  const granted = member.pageAccess
    ? grantable.filter((p) => member.pageAccess!.includes(p.feature))
    : grantable;
  if (granted.length === grantable.length) return "All pages";
  return `${granted.length} of ${grantable.length} pages`;
}

const STATUS_COLOR: Record<TeamMember["status"], string> = {
  Active: "var(--success)",
  Invited: "var(--info)",
  Suspended: "var(--warning)",
};

export function TeamList() {
  usePageTitle("Team");
  const { team, updateTeamMember, removeTeamMember } = useAppData();
  const loading = useMockLoading();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<TeamMember | null>(null);
  const [accessTarget, setAccessTarget] = useState<TeamMember | null>(null);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-4 flex items-center justify-between">
        <Link
          to="/team/permissions"
          className="text-sm font-medium text-brand-primary hover:underline"
        >
          View permissions
        </Link>
        <Button variant="accent" onClick={() => setInviteOpen(true)}>
          <UserPlus size={16} aria-hidden="true" />
          Invite Member
        </Button>
      </div>

      <div className="overflow-hidden rounded-md border border-border bg-white shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-subtle/60 text-xs uppercase tracking-wide text-text-secondary">
              <th className="px-4 py-3 text-left font-medium">Member</th>
              <th className="px-4 py-3 text-left font-medium">Role</th>
              <th className="px-4 py-3 text-left font-medium">Page Access</th>
              <th className="px-4 py-3 text-left font-medium">Date Joined</th>
              <th className="px-4 py-3 text-left font-medium">Last Active</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <SkeletonRow key={i} columns={7} />
              ))
            ) : team.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-0">
                  <EmptyState
                    icon={Users}
                    heading="No team members yet"
                    subtext="Invite colleagues to collaborate in your workspace."
                    ctaLabel="Invite Member"
                    onCta={() => setInviteOpen(true)}
                  />
                </td>
              </tr>
            ) : (
              team.map((member) => (
                <tr
                  key={member.id}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={member.name} size={36} />
                      <div>
                        <p className="font-medium text-text-primary">
                          {member.name}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {/* Inline role edit */}
                    <select
                      value={member.role}
                      onChange={(e) =>
                        updateTeamMember(member.id, {
                          role: e.target.value as Role,
                        })
                      }
                      aria-label={`Role for ${member.name}`}
                      className="rounded-sm border border-transparent bg-transparent px-1.5 py-1 text-sm text-text-primary hover:border-border focus:border-brand-primary"
                    >
                      {ALL_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setAccessTarget(member)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-1 text-sm text-text-primary hover:border-brand-primary/50"
                    >
                      <SlidersHorizontal size={13} aria-hidden="true" />
                      {pageAccessSummary(member)}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-text-secondary">
                    {formatDate(member.dateJoined)}
                  </td>
                  <td className="px-4 py-3 text-text-secondary">
                    {member.status === "Invited"
                      ? "Pending"
                      : timeAgo(member.lastActive, new Date("2025-01-24T18:00:00"))}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 text-sm font-medium"
                      style={{ color: STATUS_COLOR[member.status] }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: STATUS_COLOR[member.status] }}
                      />
                      {member.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Dropdown
                      trigger={
                        <button
                          type="button"
                          aria-label={`Actions for ${member.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
                        >
                          <MoreVertical size={16} aria-hidden="true" />
                        </button>
                      }
                    >
                      {member.status === "Suspended" ? (
                        <DropdownItem
                          onSelect={() =>
                            updateTeamMember(member.id, { status: "Active" })
                          }
                        >
                          <UserCheck size={15} aria-hidden="true" />
                          Reactivate
                        </DropdownItem>
                      ) : (
                        <DropdownItem
                          onSelect={() =>
                            updateTeamMember(member.id, { status: "Suspended" })
                          }
                        >
                          <ShieldX size={15} aria-hidden="true" />
                          Suspend
                        </DropdownItem>
                      )}
                      <DropdownItem onSelect={() => setAccessTarget(member)}>
                        <SlidersHorizontal size={15} aria-hidden="true" />
                        Manage page access
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem
                        destructive
                        onSelect={() => setRemoveTarget(member)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        Remove
                      </DropdownItem>
                    </Dropdown>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <InviteMemberModal open={inviteOpen} onOpenChange={setInviteOpen} />
      <ManagePageAccessModal
        member={accessTarget}
        onOpenChange={(o) => !o && setAccessTarget(null)}
      />
      <ConfirmDialog
        open={removeTarget !== null}
        onOpenChange={(o) => !o && setRemoveTarget(null)}
        title="Remove team member"
        description={`This removes ${removeTarget?.name ?? "this member"}'s access to the workspace immediately.`}
        confirmLabel="Remove member"
        confirmWord="REMOVE"
        onConfirm={() => {
          if (removeTarget) removeTeamMember(removeTarget.id);
        }}
      />
    </div>
  );
}
