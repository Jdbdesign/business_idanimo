import { useEffect, useState } from "react";
import { Key, Copy, Check, Eye, Plus, Trash2 } from "lucide-react";
import { usePageTitle } from "@/components/shell/AppShell";
import {
  TabsRoot,
  TabsList,
  TabTrigger,
  TabsContent,
} from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useAppData } from "@/store/AppData";
import { apiUsage } from "@/data/mock";
import { formatDate } from "@/lib/format";
import type { ApiKey } from "@/types";

const PERMISSIONS = [
  "Statement Processing",
  "Classification",
  "Score",
  "Insight",
  "Fraud Detection",
  "Transaction Trace",
];

function KeyCard({ apiKey }: { apiKey: ApiKey }) {
  const { removeApiKey } = useAppData();
  const [revealOpen, setRevealOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [password, setPassword] = useState("");
  const [revokeOpen, setRevokeOpen] = useState(false);

  // Auto re-mask after 30 seconds.
  useEffect(() => {
    if (!revealed) return;
    setCountdown(30);
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          setRevealed(false);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [revealed]);

  return (
    <div className="rounded-md border border-border bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
            <Key size={17} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-text-primary">
              {apiKey.name}
            </p>
            <p className="text-xs text-text-secondary">
              Created {formatDate(apiKey.createdAt)} ·{" "}
              {apiKey.lastUsedAt
                ? `last used ${formatDate(apiKey.lastUsedAt)}`
                : "never used"}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="text-destructive"
          onClick={() => setRevokeOpen(true)}
        >
          <Trash2 size={14} aria-hidden="true" />
          Revoke
        </Button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <code className="flex-1 rounded-sm bg-bg-subtle px-3 py-2 font-data text-sm text-text-primary">
          {revealed ? apiKey.fullKey : apiKey.maskedKey}
        </code>
        {revealed ? (
          <span className="text-xs text-text-secondary">
            Re-masks in {countdown}s
          </span>
        ) : (
          <Button variant="outline" size="sm" onClick={() => setRevealOpen(true)}>
            <Eye size={14} aria-hidden="true" />
            Reveal
          </Button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {apiKey.permissions.map((p) => (
          <span
            key={p}
            className="rounded-sm bg-brand-primary/10 px-2 py-0.5 text-xs font-medium text-brand-primary"
          >
            {p}
          </span>
        ))}
      </div>

      {/* Password confirm to reveal */}
      <Modal
        open={revealOpen}
        onOpenChange={(o) => {
          setRevealOpen(o);
          if (!o) setPassword("");
        }}
        title="Confirm your password"
        description="For your security, confirm your password to reveal this key."
        footer={
          <>
            <Button variant="ghost" onClick={() => setRevealOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={password.length < 1}
              onClick={() => {
                setRevealed(true);
                setRevealOpen(false);
                setPassword("");
              }}
            >
              Reveal key
            </Button>
          </>
        }
      >
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </Modal>

      <ConfirmDialog
        open={revokeOpen}
        onOpenChange={setRevokeOpen}
        title="Revoke API key"
        description={`Revoking "${apiKey.name}" immediately breaks any integration using it. This cannot be undone.`}
        confirmLabel="Revoke key"
        onConfirm={() => removeApiKey(apiKey.id)}
      />
    </div>
  );
}

function CreateKeyModal({
  open,
  onOpenChange,
  environment,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  environment: "live" | "test";
}) {
  const { addApiKey } = useAppData();
  const [name, setName] = useState("");
  const [perms, setPerms] = useState<string[]>(["Statement Processing"]);
  const [created, setCreated] = useState<ApiKey | null>(null);
  const [copied, setCopied] = useState(false);

  function toggle(p: string) {
    setPerms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  }

  function generate() {
    if (!name.trim() || perms.length === 0) return;
    const suffix = name.replace(/[^a-z0-9]/gi, "").slice(0, 5) || "key00";
    const full = `sk_${environment}_${Math.abs(
      name.length * 7919,
    ).toString(36)}REPLACEDdemoKey${suffix}`;
    const key: ApiKey = {
      id: `key-${suffix}-${name.length}`,
      name: name.trim(),
      environment,
      createdAt: new Date().toISOString().slice(0, 10),
      lastUsedAt: null,
      maskedKey: `sk_${environment}_${"•".repeat(24)}${suffix}`,
      fullKey: full,
      permissions: perms,
    };
    addApiKey(key);
    setCreated(key);
  }

  function close() {
    onOpenChange(false);
    setTimeout(() => {
      setName("");
      setPerms(["Statement Processing"]);
      setCreated(null);
      setCopied(false);
    }, 200);
  }

  return (
    <Modal
      open={open}
      onOpenChange={(o) => (o ? onOpenChange(o) : close())}
      title={created ? "Key created" : "Create a new API key"}
      footer={
        created ? (
          <Button onClick={close}>Done</Button>
        ) : (
          <>
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
            <Button
              onClick={generate}
              disabled={!name.trim() || perms.length === 0}
            >
              Generate Key
            </Button>
          </>
        )
      }
    >
      {created ? (
        <div className="flex flex-col gap-3">
          <p className="rounded-sm bg-brand-accent-soft px-3 py-2 text-sm text-[#8a5a00]">
            Copy this key now. For security, it will not be shown again.
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 break-all rounded-sm bg-bg-subtle px-3 py-2 font-data text-sm text-text-primary">
              {created.fullKey}
            </code>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard?.writeText(created.fullKey);
                setCopied(true);
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <TextField
            label="Key name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Production server"
          />
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-text-primary">
              Permissions
            </span>
            <div className="grid grid-cols-2 gap-2">
              {PERMISSIONS.map((p) => (
                <label
                  key={p}
                  className="flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={perms.includes(p)}
                    onChange={() => toggle(p)}
                    className="accent-brand-primary"
                  />
                  {p}
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

function Environment({ env }: { env: "live" | "test" }) {
  const { apiKeys } = useAppData();
  const [createOpen, setCreateOpen] = useState(false);
  const keys = apiKeys.filter((k) => k.environment === env);

  return (
    <div className="flex flex-col gap-4 pt-6">
      <div className="flex justify-end">
        <Button onClick={() => setCreateOpen(true)}>
          <Plus size={16} aria-hidden="true" />
          Create New Key
        </Button>
      </div>

      {keys.length === 0 ? (
        <div className="rounded-md border border-border bg-white shadow-card">
          <EmptyState
            icon={Key}
            heading="No keys in this environment"
            subtext="Create a key to start integrating with the Idanimo API."
            ctaLabel="Create New Key"
            onCta={() => setCreateOpen(true)}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {keys.map((k) => (
            <KeyCard key={k.id} apiKey={k} />
          ))}
        </div>
      )}

      {/* Usage metrics */}
      <section className="mt-2">
        <h2 className="mb-3 font-display text-md font-bold text-text-primary">
          Usage this month
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {apiUsage.callsThisMonth.toLocaleString("en-NG")}
            </p>
            <p className="mt-1 text-sm text-text-secondary">API calls</p>
          </div>
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {apiUsage.errorRate}%
            </p>
            <p className="mt-1 text-sm text-text-secondary">Error rate</p>
          </div>
          <div className="rounded-md border border-border bg-white p-4 shadow-card">
            <p className="font-display text-2xl font-bold text-text-primary">
              {apiUsage.avgLatencyMs}ms
            </p>
            <p className="mt-1 text-sm text-text-secondary">Average latency</p>
          </div>
        </div>
        <a
          href="#"
          className="mt-3 inline-block text-sm font-medium text-brand-primary hover:underline"
        >
          View full API documentation →
        </a>
      </section>

      <CreateKeyModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        environment={env}
      />
    </div>
  );
}

export function APIKeys() {
  usePageTitle("API Keys");
  return (
    <div className="p-6 lg:p-8">
      <TabsRoot defaultValue="live">
        <TabsList>
          <TabTrigger value="live">Live</TabTrigger>
          <TabTrigger value="test">Test</TabTrigger>
        </TabsList>
        <TabsContent value="live" className="focus-visible:outline-none">
          <Environment env="live" />
        </TabsContent>
        <TabsContent value="test" className="focus-visible:outline-none">
          <Environment env="test" />
        </TabsContent>
      </TabsRoot>
    </div>
  );
}
