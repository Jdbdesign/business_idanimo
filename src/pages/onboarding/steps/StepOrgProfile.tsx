import { TextField, SelectField, FieldWrap } from "@/components/ui/Field";
import { LogoUpload } from "@/components/ui/LogoUpload";
import { nigerianIndustries } from "@/data/mock";
import type { StepProps } from "../wizardTypes";

export function StepOrgProfile({ data, update }: StepProps) {
  return (
    <div className="flex flex-col gap-5">
      <TextField
        label="Organisation legal name"
        value={data.legalName}
        onChange={(e) => update({ legalName: e.target.value })}
        placeholder="Sterling Microfinance Bank"
      />

      <div className="grid grid-cols-2 gap-5">
        <SelectField
          label="Industry"
          value={data.industry}
          onChange={(e) => update({ industry: e.target.value })}
          options={[
            { value: "", label: "Select an industry" },
            ...nigerianIndustries.map((i) => ({ value: i, label: i })),
          ]}
        />
        <TextField
          label="Website"
          value={data.website}
          onChange={(e) => update({ website: e.target.value })}
          placeholder="https://example.ng"
        />
      </div>

      <div className="grid grid-cols-2 gap-5">
        <TextField label="Country" value={data.country} readOnly />
        <TextField
          label="Phone number"
          value={data.phone}
          onChange={(e) => update({ phone: e.target.value })}
          placeholder="+234 800 000 0000"
        />
      </div>

      <FieldWrap label="Organisation logo">
        <LogoUpload value={data.logo} onChange={(v) => update({ logo: v })} />
      </FieldWrap>
    </div>
  );
}
