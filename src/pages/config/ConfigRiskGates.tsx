import { useState } from "react";
import { RiskGateCard } from "@/components/config/RiskGateCard";
import { AddGateForm } from "@/components/config/AddGateForm";
import { useAppData } from "@/store/AppData";

export function ConfigRiskGates() {
  const { gates, setGates } = useAppData();
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  function toggle(id: string, enabled: boolean) {
    setGates(gates.map((g) => (g.id === id ? { ...g, enabled } : g)));
  }

  function remove(id: string) {
    setGates(gates.filter((g) => g.id !== id));
  }

  // Simple HTML5 drag-to-reorder, no external library.
  function onDrop(targetIndex: number) {
    if (dragIndex === null || dragIndex === targetIndex) return;
    const next = [...gates];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetIndex, 0, moved);
    setGates(next);
    setDragIndex(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-secondary">
        Drag gates to set evaluation priority. Toggle to enable or disable each
        red flag.
      </p>

      <div className="flex flex-col gap-3">
        {gates.map((gate, i) => (
          <div
            key={gate.id}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(i)}
            className={dragIndex === i ? "opacity-50" : ""}
          >
            <RiskGateCard
              gate={gate}
              draggable
              onToggle={(enabled) => toggle(gate.id, enabled)}
              onDelete={() => remove(gate.id)}
            />
          </div>
        ))}
      </div>

      <AddGateForm onAdd={(gate) => setGates([...gates, gate])} />
    </div>
  );
}
