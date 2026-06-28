import { chipColor } from "@/lib/format";

interface BankChipsProps {
  banks: string[];
}

/** Coloured text abbreviation chips standing in for bank logos. */
export function BankChips({ banks }: BankChipsProps) {
  if (banks.length === 0) {
    return <span className="text-sm text-text-secondary">-</span>;
  }
  return (
    <div className="flex flex-wrap gap-1">
      {banks.map((bank) => (
        <span
          key={bank}
          className="rounded-sm px-1.5 py-0.5 font-data text-[11px] font-medium"
          style={{
            color: chipColor(bank),
            backgroundColor: `color-mix(in srgb, ${chipColor(bank)} 12%, white)`,
          }}
        >
          {bank}
        </span>
      ))}
    </div>
  );
}
