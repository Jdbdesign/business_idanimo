import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  /** When set, the user must type this word to enable the confirm button. */
  confirmWord?: string;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  confirmWord,
}: ConfirmDialogProps) {
  const [typed, setTyped] = useState("");
  const canConfirm = !confirmWord || typed === confirmWord;

  function handleConfirm() {
    if (!canConfirm) return;
    onConfirm();
    setTyped("");
    onOpenChange(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) setTyped("");
        onOpenChange(o);
      }}
      title={title}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={!canConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm text-text-primary">{description}</p>
      {confirmWord && (
        <div className="mt-4 flex flex-col gap-1.5">
          <label
            htmlFor="confirm-word"
            className="text-sm text-text-secondary"
          >
            Type <span className="font-data font-medium text-text-primary">{confirmWord}</span> to confirm
          </label>
          <input
            id="confirm-word"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            className="w-full rounded-sm border border-border bg-white px-3 py-2 text-sm focus:border-destructive"
            autoComplete="off"
          />
        </div>
      )}
    </Modal>
  );
}
