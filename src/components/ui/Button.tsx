import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost" | "destructive";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-primary text-text-inverse hover:brightness-110 active:scale-[0.98]",
  accent:
    "bg-brand-accent text-text-primary hover:brightness-105 active:scale-[0.98]",
  outline:
    "border border-border bg-white text-text-primary hover:bg-bg-subtle active:scale-[0.98]",
  ghost: "text-text-secondary hover:bg-bg-subtle hover:text-text-primary",
  destructive:
    "bg-destructive text-text-inverse hover:brightness-110 active:scale-[0.98]",
};

const SIZES: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={[
          "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-40",
          VARIANTS[variant],
          SIZES[size],
          className,
        ].join(" ")}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
