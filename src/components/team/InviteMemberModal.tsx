import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { FieldWrap } from "@/components/ui/Field";
import { ALL_ROLES } from "@/hooks/useRole";
import {
  PageAccessChecklist,
  defaultPageAccess,
} from "@/components/team/PageAccessChecklist";
import { useAppData } from "@/store/AppData";
import { isEmail } from "@/lib/validation";
import type { Feature, Role, TeamMember } from "@/types";

const ROLE_HELP: Record<Role, string> = {
  Administrator: "Full access to all sections, billing, and API keys.",
  "Credit Officer": "Borrowers, invitations, and the financial workspace.",
  Analyst: "Read-only access to borrowers and the workspace.",
  Auditor: "Read-only workspace, integrity, and classified transactions.",
  Viewer: "Overview dashboard metrics only.",
};

interface InviteMemberModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteMemberModal({ open, onOpenChange }: InviteMemberModalProps) {
  const { addTeamMember } = useAppData();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Credit Officer");
  const [pages, setPages] = useState<Feature[]>(() =>
    defaultPageAccess("Credit Officer"),
  );

  const canSend = isEmail(email) && pages.length > 0;

  function changeRole(next: Role) {
    setRole(next);
    // Reset granted pages to the new role's default set.
    setPages(defaultPageAccess(next));
  }

  function reset() {
    setName("");
    setEmail("");
    setRole("Credit Officer");
    setPages(defaultPageAccess("Credit Officer"));
  }

  function send() {
    if (!canSend) return;
    const member: TeamMember = {
      id: `tm-${email.replace(/[^a-z0-9]/gi, "").slice(0, 10)}`,
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
      role,
      dateJoined: new Date().toISOString().slice(0, 10),
      lastActive: new Date().toISOString(),
      status: "Invited",
      pageAccess: pages,
    };
    addTeamMember(member);
    reset();
    onOpenChange(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Invite a team member"
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={send} disabled={!canSend}>
            Send Invite
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <TextField
          label="Full name"
          optional
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Folake Bello"
        />
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="colleague@sterlingmfb.ng"
        />
        <FieldWrap label="Role" hint={ROLE_HELP[role]}>
          <select
            value={role}
            onChange={(e) => changeRole(e.target.value as Role)}
            className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm focus:border-brand-primary"
          >
            {ALL_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </FieldWrap>

        <div className="border-t border-border pt-4">
          <PageAccessChecklist role={role} value={pages} onChange={setPages} />
        </div>
      </div>
    </Modal>
  );
}
