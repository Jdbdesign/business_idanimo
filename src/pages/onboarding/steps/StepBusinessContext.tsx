import { FieldWrap } from "@/components/ui/Field";
import { PillGroup } from "@/components/ui/PillGroup";
import { naira } from "@/lib/format";
import {
  CUSTOMER_SEGMENTS,
  LENDING_PRODUCTS,
  RISK_APPETITE_LABELS,
  type StepProps,
} from "../wizardTypes";

function NairaInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (digits: string) => void;
}) {
  const id = `loan-${label.toLowerCase()}`;
  return (
    <FieldWrap label={label} htmlFor={id}>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-secondary">
          ₦
        </span>
        <input
          id={id}
          inputMode="numeric"
          value={value ? Number(value).toLocaleString("en-NG") : ""}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ""))}
          placeholder="0"
          className="w-full rounded-sm border border-border bg-white py-2 pl-7 pr-3 text-sm text-text-primary focus:border-brand-primary"
        />
      </div>
    </FieldWrap>
  );
}

export function StepBusinessContext({ data, update }: StepProps) {
  return (
    <div className="flex flex-col gap-6">
      <FieldWrap label="Describe your primary customer">
        <PillGroup
          options={CUSTOMER_SEGMENTS}
          selected={data.segments}
          onChange={(segments) => update({ segments })}
        />
      </FieldWrap>

      <FieldWrap label="What is your primary lending product?">
        <PillGroup
          options={LENDING_PRODUCTS}
          selected={data.products}
          onChange={(products) => update({ products })}
        />
      </FieldWrap>

      <FieldWrap label="What is your risk appetite?">
        <div>
          <input
            type="range"
            min={0}
            max={4}
            step={1}
            value={data.riskAppetite}
            onChange={(e) => update({ riskAppetite: Number(e.target.value) })}
            aria-label="Risk appetite"
            className="w-full accent-brand-primary"
          />
          <div className="mt-1 flex justify-between text-xs text-text-secondary">
            {RISK_APPETITE_LABELS.map((label, i) => (
              <span
                key={label}
                className={
                  i === data.riskAppetite
                    ? "font-medium text-brand-primary"
                    : ""
                }
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </FieldWrap>

      <FieldWrap label="Typical loan size range">
        <div className="grid grid-cols-2 gap-5">
          <NairaInput
            label="Minimum"
            value={data.loanMin}
            onChange={(loanMin) => update({ loanMin })}
          />
          <NairaInput
            label="Maximum"
            value={data.loanMax}
            onChange={(loanMax) => update({ loanMax })}
          />
        </div>
        {data.loanMin && data.loanMax && (
          <p className="mt-1 text-xs text-text-secondary">
            Loans from {naira(Number(data.loanMin))} to{" "}
            {naira(Number(data.loanMax))}.
          </p>
        )}
      </FieldWrap>
    </div>
  );
}
