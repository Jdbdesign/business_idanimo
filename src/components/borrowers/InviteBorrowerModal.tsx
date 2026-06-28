import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TextField, TextAreaField } from "@/components/ui/Field";
import { PillGroup } from "@/components/ui/PillGroup";
import { useAppData } from "@/store/AppData";
import { institution } from "@/data/mock";
import { isEmail } from "@/lib/validation";
import type { Borrower } from "@/types";

const DOCUMENTS = [
  "Bank Statement",
  "Investment Records",
  "Asset Documents",
  "Additional Notes",
];

interface InviteBorrowerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteBorrowerModal({
  open,
  onOpenChange,
}: InviteBorrowerModalProps) {
  const { addBorrower } = useAppData();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reference, setReference] = useState("");
  const [docs, setDocs] = useState<string[]>(["Bank Statement"]);
  const [message, setMessage] = useState("");

  const canSend = name.trim().length > 1 && isEmail(email);

  function reset() {
    setName("");
    setEmail("");
    setReference("");
    setDocs(["Bank Statement"]);
    setMessage("");
  }

  function send() {
    if (!canSend) return;
    const id = `br-${name.trim().toLowerCase().replace(/\s+/g, "-")}-${email.length}`;
    const today = new Date().toISOString().slice(0, 10);
    const newBorrower: Borrower = {
      id,
      name: name.trim(),
      email: email.trim(),
      status: "Invited",
      riskLevel: "Pending",
      idanimoScore: null,
      banks: [],
      statementCount: 0,
      invitedAt: today,
      invitedBy: "Victor Adeyemi",
      lastUpdated: today,
      loanReference: reference.trim() || undefined,
      bvnVerified: false,
      kyc: [
        { label: "Account created", status: "pending" },
        { label: "Identity verified", status: "pending" },
        { label: "BVN linked", status: "pending" },
        { label: "Consent granted", status: "pending" },
      ],
      documents: [],
      activity: [
        {
          id: `${id}-ev1`,
          type: "invitation",
          description: "Invitation sent by Victor Adeyemi",
          timestamp: new Date().toISOString(),
          status: "invited",
        },
      ],
    };
    addBorrower(newBorrower);
    reset();
    onOpenChange(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Invite a Borrower"
      wide
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={send} disabled={!canSend}>
            Send Invitation
          </Button>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <TextField
            label="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ngozi Eze"
          />
          <TextField
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ngozi@example.com"
          />
          <TextField
            label="Loan reference / ID"
            optional
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="STG-2025-0001"
            hint="Internal reference for your records."
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-text-primary">
              Requested documents
            </span>
            <PillGroup options={DOCUMENTS} selected={docs} onChange={setDocs} />
          </div>
          <TextAreaField
            label="Personal message to borrower"
            optional
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add a short note shown in the invitation email."
          />
        </div>

        {/* Invitation preview */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-text-primary">
            Invitation preview
          </span>
          <div className="flex-1 overflow-hidden rounded-md border border-border bg-bg-subtle/60">
            <div className="flex items-center gap-2 border-b border-border bg-white px-4 py-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-primary text-xs font-bold text-text-inverse">
                {institution.legalName.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-sm font-medium text-text-primary">
                {institution.legalName}
              </span>
            </div>
            <div className="px-4 py-4 text-sm text-text-primary">
              <p className="font-medium">Hello {name.trim() || "there"},</p>
              <p className="mt-2 text-text-secondary">
                {institution.legalName} has invited you to securely share your
                financial information through Idanimo.
              </p>
              {message.trim() && (
                <p className="mt-2 rounded-sm border-l-2 border-brand-primary bg-white px-3 py-2 italic text-text-secondary">
                  {message.trim()}
                </p>
              )}
              <p className="mt-3 text-text-secondary">
                Requested: {docs.length ? docs.join(", ") : "Bank Statement"}.
              </p>
              <span className="mt-4 inline-flex rounded-md bg-brand-primary px-3 py-1.5 text-xs font-medium text-text-inverse">
                Accept invitation
              </span>
              <p className="mt-4 text-xs text-text-secondary">
                Powered by Idanimo
              </p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
