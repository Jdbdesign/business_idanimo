import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { StepWizard } from "@/components/ui/StepWizard";
import { Button } from "@/components/ui/Button";
import { riskGates } from "@/data/mock";
import { StepOrgProfile } from "./steps/StepOrgProfile";
import { StepBusinessContext } from "./steps/StepBusinessContext";
import { StepRiskGates } from "./steps/StepRiskGates";
import { StepInviteTeam } from "./steps/StepInviteTeam";
import type { WizardData } from "./wizardTypes";

const STEPS = [
  "Organisation Profile",
  "Business Context",
  "Risk Gates",
  "Invite Team",
];

const INITIAL: WizardData = {
  legalName: "",
  industry: "",
  website: "",
  country: "Nigeria",
  phone: "",
  logo: null,
  segments: [],
  products: [],
  riskAppetite: 2,
  loanMin: "",
  loanMax: "",
  gates: riskGates.map((g) => ({ ...g })),
  invites: [{ email: "", role: "Credit Officer" }],
};

export function BusinessConfig() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(INITIAL);

  const update = (patch: Partial<WizardData>) =>
    setData((prev) => ({ ...prev, ...patch }));

  const isLast = step === STEPS.length - 1;

  function next() {
    if (isLast) {
      navigate("/onboarding/complete");
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <div className="min-h-screen bg-bg-subtle">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="font-display text-xl font-bold text-text-primary">
          Set up your workspace
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          A few details so Idanimo can tailor analysis to your institution.
        </p>

        <div className="mt-8">
          <StepWizard steps={STEPS} currentStep={step} />
        </div>

        <div className="mt-8 rounded-lg border border-border bg-white p-6 shadow-card">
          <h2 className="mb-5 font-display text-lg font-bold text-text-primary">
            {STEPS[step]}
          </h2>

          {step === 0 && <StepOrgProfile data={data} update={update} />}
          {step === 1 && <StepBusinessContext data={data} update={update} />}
          {step === 2 && <StepRiskGates data={data} update={update} />}
          {step === 3 && <StepInviteTeam data={data} update={update} />}
        </div>

        <div className="mt-6 flex items-center justify-between">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft size={16} aria-hidden="true" />
              Back
            </Button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            {isLast && (
              <Button
                variant="ghost"
                onClick={() => navigate("/onboarding/complete")}
              >
                Skip for now
              </Button>
            )}
            <Button onClick={next}>
              {isLast ? "Finish setup" : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
