// Password rules: min 8 chars, uppercase, number, special character.

export interface PasswordCheck {
  label: string;
  passed: boolean;
}

export function passwordChecks(value: string): PasswordCheck[] {
  return [
    { label: "At least 8 characters", passed: value.length >= 8 },
    { label: "One uppercase letter", passed: /[A-Z]/.test(value) },
    { label: "One number", passed: /[0-9]/.test(value) },
    {
      label: "One special character",
      passed: /[^A-Za-z0-9]/.test(value),
    },
  ];
}

export function passwordIsValid(value: string): boolean {
  return passwordChecks(value).every((c) => c.passed);
}

export function passwordStrength(value: string): number {
  return passwordChecks(value).filter((c) => c.passed).length;
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
