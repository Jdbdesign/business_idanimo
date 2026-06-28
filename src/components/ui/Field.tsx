import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

const fieldBase =
  "w-full rounded-sm border border-border bg-white px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary transition-colors focus:border-brand-primary disabled:bg-bg-subtle disabled:text-text-secondary";

interface LabelWrapProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}

export function FieldWrap({
  label,
  htmlFor,
  hint,
  optional,
  error,
  children,
}: LabelWrapProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-text-primary"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal text-text-secondary">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-text-secondary">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, hint, optional, error, id, className = "", ...props }, ref) => {
    const fieldId = id ?? `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
    return (
      <FieldWrap
        label={label}
        htmlFor={fieldId}
        hint={hint}
        optional={optional}
        error={error}
      >
        <input
          ref={ref}
          id={fieldId}
          className={`${fieldBase} ${
            error ? "border-destructive" : ""
          } ${className}`}
          {...props}
        />
      </FieldWrap>
    );
  },
);
TextField.displayName = "TextField";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  optional?: boolean;
}

export function TextAreaField({
  label,
  hint,
  optional,
  id,
  className = "",
  ...props
}: TextAreaProps) {
  const fieldId = id ?? `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <FieldWrap label={label} htmlFor={fieldId} hint={hint} optional={optional}>
      <textarea
        id={fieldId}
        className={`${fieldBase} min-h-[88px] resize-y ${className}`}
        {...props}
      />
    </FieldWrap>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  optional?: boolean;
  options: { value: string; label: string }[];
}

export function SelectField({
  label,
  hint,
  optional,
  options,
  id,
  className = "",
  ...props
}: SelectFieldProps) {
  const fieldId = id ?? `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <FieldWrap label={label} htmlFor={fieldId} hint={hint} optional={optional}>
      <select
        id={fieldId}
        className={`${fieldBase} ${className}`}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrap>
  );
}
