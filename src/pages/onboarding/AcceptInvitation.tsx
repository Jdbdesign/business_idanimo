import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";
import { passwordChecks, passwordIsValid } from "@/lib/validation";
import { institution } from "@/data/mock";

export function AcceptInvitation() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [touchedConfirm, setTouchedConfirm] = useState(false);

  const prefilledEmail = "victor@sterlingmfb.ng";
  const checks = useMemo(() => passwordChecks(password), [password]);
  const pwValid = passwordIsValid(password);
  const match = password.length > 0 && password === confirm;
  const canSubmit = fullName.trim().length > 1 && pwValid && match;

  return (
    <div className="flex min-h-screen flex-col bg-bg-deep px-6 py-8 text-text-inverse">
      {/* Wordmark top-left */}
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#1B6B3A" />
          <path
            d="M16 7a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 3.6a5.4 5.4 0 0 1 5.4 5.4H16Z"
            fill="#02111A"
          />
          <circle cx="16" cy="16" r="2.4" fill="#F5A623" />
        </svg>
        <span className="font-display text-md font-bold">Idanimo</span>
      </div>

      <div className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-md">
          <h1 className="font-display text-2xl font-bold leading-tight">
            You've been invited to Business Idanimo
          </h1>
          <p className="mt-3 text-base text-white/70">
            {institution.legalName} has set up an account. Create your admin
            credentials to get started.
          </p>

          <form
            className="mt-8 flex flex-col gap-5 rounded-lg bg-white p-6 text-text-primary shadow-modal"
            onSubmit={(e) => {
              e.preventDefault();
              if (canSubmit) navigate("/onboarding");
            }}
          >
            <TextField
              label="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jane Doe"
              autoComplete="name"
            />

            <TextField
              label="Work email"
              type="email"
              value={prefilledEmail}
              readOnly
              hint="This email was set by your Idanimo account manager."
            />

            <div>
              <div className="relative">
                <TextField
                  label="Password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-3 top-[33px] text-text-secondary hover:text-text-primary"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {/* Real-time strength checklist */}
              <ul className="mt-2 grid grid-cols-2 gap-1.5">
                {checks.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-1.5 text-xs"
                    style={{
                      color: c.passed
                        ? "var(--success)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {c.passed ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <X size={13} aria-hidden="true" />
                    )}
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>

            <TextField
              label="Confirm password"
              type={showPw ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              onBlur={() => setTouchedConfirm(true)}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              error={
                touchedConfirm && confirm.length > 0 && !match
                  ? "Passwords do not match"
                  : undefined
              }
            />

            <Button type="submit" disabled={!canSubmit} className="w-full">
              Create account
            </Button>

            <p className="text-center text-xs text-text-secondary">
              By continuing, you agree to Idanimo's Terms of Service.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
