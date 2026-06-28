import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "./Button";

interface SaveButtonProps {
  label?: string;
  onSave?: () => void;
}

/** Save button that shows a transient "Saved" confirmation (mock persistence). */
export function SaveButton({ label = "Save Changes", onSave }: SaveButtonProps) {
  const [saved, setSaved] = useState(false);

  function handleClick() {
    onSave?.();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="flex items-center gap-3">
      <Button onClick={handleClick}>{label}</Button>
      {saved && (
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
          <Check size={15} aria-hidden="true" />
          Saved
        </span>
      )}
    </div>
  );
}
