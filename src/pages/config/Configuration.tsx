import { useState } from "react";
import { usePageTitle } from "@/components/shell/AppShell";
import {
  TabsRoot,
  TabsList,
  TabTrigger,
  TabsContent,
} from "@/components/ui/Tabs";
import { TextField, SelectField, FieldWrap } from "@/components/ui/Field";
import { LogoUpload } from "@/components/ui/LogoUpload";
import { PillGroup } from "@/components/ui/PillGroup";
import { Toggle } from "@/components/ui/Toggle";
import { SaveButton } from "@/components/ui/SaveButton";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ConfigRiskGates } from "./ConfigRiskGates";
import { institution, nigerianIndustries } from "@/data/mock";
import { naira } from "@/lib/format";
import {
  CUSTOMER_SEGMENTS,
  LENDING_PRODUCTS,
  RISK_APPETITE_LABELS,
} from "@/pages/onboarding/wizardTypes";

const card = "rounded-md border border-border bg-white p-6 shadow-card";

function OrgProfileTab() {
  const [logo, setLogo] = useState<string | null>(null);
  return (
    <div className={`${card} flex max-w-2xl flex-col gap-5`}>
      <TextField label="Organisation legal name" defaultValue={institution.legalName} />
      <div className="grid grid-cols-2 gap-5">
        <SelectField
          label="Industry"
          defaultValue={institution.industry}
          options={nigerianIndustries.map((i) => ({ value: i, label: i }))}
        />
        <TextField label="Website" defaultValue={institution.website} />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <TextField label="Country" defaultValue={institution.country} readOnly />
        <TextField label="Phone number" defaultValue={institution.phone} />
      </div>
      <FieldWrap label="Organisation logo">
        <LogoUpload value={logo} onChange={setLogo} />
      </FieldWrap>
      <SaveButton />
    </div>
  );
}

function BusinessContextTab() {
  const [segments, setSegments] = useState(institution.customerSegments);
  const [products, setProducts] = useState(institution.lendingProducts);
  const [appetite, setAppetite] = useState(institution.riskAppetite);

  return (
    <div className={`${card} flex max-w-2xl flex-col gap-6`}>
      <FieldWrap label="Primary customer segments">
        <PillGroup
          options={CUSTOMER_SEGMENTS}
          selected={segments}
          onChange={setSegments}
        />
      </FieldWrap>
      <FieldWrap label="Lending products">
        <PillGroup
          options={LENDING_PRODUCTS}
          selected={products}
          onChange={setProducts}
        />
      </FieldWrap>
      <FieldWrap label="Risk appetite">
        <div>
          <input
            type="range"
            min={0}
            max={4}
            value={appetite}
            onChange={(e) => setAppetite(Number(e.target.value))}
            aria-label="Risk appetite"
            className="w-full accent-brand-primary"
          />
          <div className="mt-1 flex justify-between text-xs text-text-secondary">
            {RISK_APPETITE_LABELS.map((l, i) => (
              <span key={l} className={i === appetite ? "font-medium text-brand-primary" : ""}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </FieldWrap>
      <div className="grid grid-cols-2 gap-5">
        <TextField
          label="Minimum loan size"
          defaultValue={naira(institution.loanSizeMin)}
        />
        <TextField
          label="Maximum loan size"
          defaultValue={naira(institution.loanSizeMax)}
        />
      </div>
      <SaveButton />
    </div>
  );
}

const NOTIFICATIONS = [
  { id: "analysis", label: "Analysis complete", desc: "When a borrower analysis finishes." },
  { id: "gate", label: "Risk gate triggered", desc: "When any configured gate trips." },
  { id: "team", label: "New team member", desc: "When a teammate accepts an invite." },
  { id: "weekly", label: "Weekly digest", desc: "A summary every Monday morning." },
  { id: "monthly", label: "Monthly report", desc: "Portfolio report on the 1st." },
];

function NotificationsTab() {
  const [on, setOn] = useState<Record<string, boolean>>({
    analysis: true,
    gate: true,
    team: false,
    weekly: true,
    monthly: false,
  });
  const [recipients, setRecipients] = useState("victor@sterlingmfb.ng");

  return (
    <div className={`${card} flex max-w-2xl flex-col gap-5`}>
      <ul className="flex flex-col divide-y divide-border">
        {NOTIFICATIONS.map((n) => (
          <li key={n.id} className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-sm font-medium text-text-primary">{n.label}</p>
              <p className="text-xs text-text-secondary">{n.desc}</p>
            </div>
            <Toggle
              checked={on[n.id]}
              onCheckedChange={(v) => setOn((p) => ({ ...p, [n.id]: v }))}
              label={n.label}
            />
          </li>
        ))}
      </ul>
      <TextField
        label="Email recipients"
        hint="Comma-separated addresses that receive these notifications."
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
      />
      <SaveButton label="Save Preferences" />
    </div>
  );
}

function BrandingTab() {
  const [color, setColor] = useState(institution.branding?.primaryColor ?? "#1B6B3A");
  const [sender, setSender] = useState(institution.branding?.senderName ?? "Sterling MFB");
  const [logo, setLogo] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div className={`${card} flex max-w-2xl flex-col gap-5`}>
      <FieldWrap
        label="Brand colour"
        hint="Used in borrower-facing communications only."
      >
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            aria-label="Brand colour"
            className="h-10 w-14 cursor-pointer rounded-sm border border-border bg-white"
          />
          <span className="font-data text-sm text-text-secondary">{color}</span>
        </div>
      </FieldWrap>

      <FieldWrap label="Header logo for borrower emails">
        <LogoUpload value={logo} onChange={setLogo} />
      </FieldWrap>

      <TextField
        label="Custom sender name"
        value={sender}
        onChange={(e) => setSender(e.target.value)}
        hint={`Emails will appear to borrowers as: ${sender || "Your Name"} via Idanimo`}
      />

      <div className="flex items-center gap-3">
        <SaveButton />
        <Button variant="outline" onClick={() => setPreviewOpen(true)}>
          Preview Email
        </Button>
      </div>

      <Modal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        title="Borrower invitation preview"
        footer={<Button onClick={() => setPreviewOpen(false)}>Close</Button>}
      >
        <div className="overflow-hidden rounded-md border border-border">
          <div
            className="flex items-center gap-2 px-5 py-4 text-text-inverse"
            style={{ backgroundColor: color }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/20 text-sm font-bold">
              {sender.slice(0, 2).toUpperCase()}
            </span>
            <span className="font-medium">{sender}</span>
          </div>
          <div className="px-5 py-5 text-sm text-text-primary">
            <p className="font-medium">Hello,</p>
            <p className="mt-2 text-text-secondary">
              {sender} has invited you to securely share your financial
              information through Idanimo.
            </p>
            <span
              className="mt-4 inline-flex rounded-md px-4 py-2 text-sm font-medium text-text-inverse"
              style={{ backgroundColor: color }}
            >
              Accept invitation
            </span>
            <p className="mt-5 text-xs text-text-secondary">
              {sender} via Idanimo · Powered by Idanimo
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function Configuration() {
  usePageTitle("Configuration");

  return (
    <div className="p-6 lg:p-8">
      <TabsRoot defaultValue="org">
        <TabsList variant="scroll">
          <TabTrigger value="org">Organisation Profile</TabTrigger>
          <TabTrigger value="context">Business Context</TabTrigger>
          <TabTrigger value="gates">Risk Gates</TabTrigger>
          <TabTrigger value="notifications">Notifications</TabTrigger>
          <TabTrigger value="branding">Branding</TabTrigger>
        </TabsList>

        <TabsContent value="org" className="pt-6 focus-visible:outline-none">
          <OrgProfileTab />
        </TabsContent>
        <TabsContent value="context" className="pt-6 focus-visible:outline-none">
          <BusinessContextTab />
        </TabsContent>
        <TabsContent value="gates" className="max-w-2xl pt-6 focus-visible:outline-none">
          <ConfigRiskGates />
        </TabsContent>
        <TabsContent value="notifications" className="pt-6 focus-visible:outline-none">
          <NotificationsTab />
        </TabsContent>
        <TabsContent value="branding" className="pt-6 focus-visible:outline-none">
          <BrandingTab />
        </TabsContent>
      </TabsRoot>
    </div>
  );
}
