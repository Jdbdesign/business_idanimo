import { RiskGateCard } from "@/components/config/RiskGateCard";
import { AddGateForm } from "@/components/config/AddGateForm";
import type { StepProps } from "../wizardTypes";

export function StepRiskGates({ data, update }: StepProps) {
  function toggleGate(id: string, enabled: boolean) {
    update({
      gates: data.gates.map((g) => (g.id === id ? { ...g, enabled } : g)),
    });
  }

  function deleteGate(id: string) {
    update({ gates: data.gates.filter((g) => g.id !== id) });
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-text-secondary">
        Turn on the red flags that matter to your institution. You can refine
        these anytime in Configuration.
      </p>

      <div className="flex flex-col gap-3">
        {data.gates.map((gate) => (
          <RiskGateCard
            key={gate.id}
            gate={gate}
            onToggle={(enabled) => toggleGate(gate.id, enabled)}
            onDelete={() => deleteGate(gate.id)}
          />
        ))}
      </div>

      <AddGateForm onAdd={(gate) => update({ gates: [...data.gates, gate] })} />
    </div>
  );
}
