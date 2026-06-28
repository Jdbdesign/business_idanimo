import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function SetupComplete() {
  const navigate = useNavigate();
  const firstName = "Victor";

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-deep px-6 text-text-inverse">
      <div className="flex max-w-md flex-col items-center text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/15 text-brand-primary ring-1 ring-brand-primary/30">
          <Lock size={34} aria-hidden="true" />
        </span>

        <h1 className="mt-6 font-display text-2xl font-bold">
          You're all set, {firstName}.
        </h1>
        <p className="mt-3 text-base text-white/70">
          Your workspace is ready. Start by inviting borrowers or exploring your
          dashboard.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <Button onClick={() => navigate("/overview")}>Go to dashboard</Button>
          <Button
            variant="outline"
            onClick={() => navigate("/borrowers")}
            className="border-white/25 bg-transparent text-text-inverse hover:bg-white/10"
          >
            Invite borrowers
          </Button>
        </div>
      </div>
    </div>
  );
}
