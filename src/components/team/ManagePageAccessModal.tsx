import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import {
  PageAccessChecklist,
  defaultPageAccess,
} from "@/components/team/PageAccessChecklist";
import { useAppData } from "@/store/AppData";
import type { Feature, TeamMember } from "@/types";

interface ManagePageAccessModalProps {
  member: TeamMember | null;
  onOpenChange: (open: boolean) => void;
}

export function ManagePageAccessModal({
  member,
  onOpenChange,
}: ManagePageAccessModalProps) {
  const { updateTeamMember } = useAppData();
  const [pages, setPages] = useState<Feature[]>([]);
  const [initialised, setInitialised] = useState<string | null>(null);

  // Seed the checklist from the member when the modal opens for them.
  if (member && initialised !== member.id) {
    setPages(member.pageAccess ?? defaultPageAccess(member.role));
    setInitialised(member.id);
  }

  function save() {
    if (!member) return;
    updateTeamMember(member.id, { pageAccess: pages });
    onOpenChange(false);
    setInitialised(null);
  }

  return (
    <Modal
      open={member !== null}
      onOpenChange={(o) => {
        if (!o) setInitialised(null);
        onOpenChange(o);
      }}
      title="Manage page access"
      description={member ? `${member.name} · ${member.role}` : undefined}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={save} disabled={pages.length === 0}>
            Save access
          </Button>
        </>
      }
    >
      {member && (
        <PageAccessChecklist
          role={member.role}
          value={pages}
          onChange={setPages}
        />
      )}
    </Modal>
  );
}
