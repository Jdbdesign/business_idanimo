interface PillGroupProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  /** Single-select behaves like radio pills. */
  single?: boolean;
}

export function PillGroup({
  options,
  selected,
  onChange,
  single = false,
}: PillGroupProps) {
  function toggle(option: string) {
    if (single) {
      onChange([option]);
      return;
    }
    onChange(
      selected.includes(option)
        ? selected.filter((s) => s !== option)
        : [...selected, option],
    );
  }

  return (
    <div className="flex flex-wrap gap-2" role="group">
      {options.map((option) => {
        const isOn = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isOn}
            onClick={() => toggle(option)}
            className={[
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors active:scale-[0.98]",
              isOn
                ? "border-brand-primary bg-brand-primary text-text-inverse"
                : "border-border bg-white text-text-primary hover:border-brand-primary/50",
            ].join(" ")}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
