import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField, SelectField } from "@/components/ui/Field";
import type { GateSeverity, RiskGate } from "@/types";

interface AddGateFormProps {
  onAdd: (gate: RiskGate) => void;
}

export function AddGateForm({ onAdd }: AddGateFormProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState<GateSeverity>("Medium");

  function submit() {
    if (!name.trim() || !description.trim()) return;
    onAdd({
      id: `gate-custom-${name.replace(/\s+/g, "-").toLowerCase()}-${name.length}`,
      name: name.trim(),
      description: description.trim(),
      severity,
      enabled: true,
      custom: true,
    });
    setName("");
    setDescription("");
    setSeverity("Medium");
    setOpen(false);
  }

  if (!open) {
    return (
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Plus size={15} aria-hidden="true" />
        Add custom gate
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-4 rounded-md border border-dashed border-border bg-bg-subtle/50 p-4">
      <TextField
        label="Gate name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Crypto exposure over threshold"
      />
      <TextField
        label="Condition description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="e.g. Crypto outflows exceed 15% of monthly spend"
      />
      <SelectField
        label="Severity"
        value={severity}
        onChange={(e) => setSeverity(e.target.value as GateSeverity)}
        options={[
          { value: "Low", label: "Low" },
          { value: "Medium", label: "Medium" },
          { value: "High", label: "High" },
        ]}
      />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={submit}
          disabled={!name.trim() || !description.trim()}
        >
          Add gate
        </Button>
      </div>
    </div>
  );
}
