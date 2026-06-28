import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TextAreaField } from "@/components/ui/Field";
import { PillGroup } from "@/components/ui/PillGroup";

const DOCUMENTS = [
  "Bank Statement",
  "Investment Records",
  "Asset Documents",
  "Payslip",
];

interface RequestDocumentsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  borrowerName: string;
}

export function RequestDocumentsModal({
  open,
  onOpenChange,
  borrowerName,
}: RequestDocumentsModalProps) {
  const [docs, setDocs] = useState<string[]>(["Bank Statement"]);
  const [message, setMessage] = useState("");

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Request additional documents"
      description={`A request will be emailed to ${borrowerName}.`}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            disabled={docs.length === 0}
          >
            Send request
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-text-primary">
            Documents to request
          </span>
          <PillGroup options={DOCUMENTS} selected={docs} onChange={setDocs} />
        </div>
        <TextAreaField
          label="Message"
          optional
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Add a short note for the borrower."
        />
      </div>
    </Modal>
  );
}
