# Business Idanimo — Design Specification
> B2B SaaS + PaaS Platform for Financial Institutions

---

## 1. Overview & Context

Business Idanimo is the institutional layer of the Idanimo ecosystem. Where "Your Idanimo" (the consumer product) helps individuals understand their financial identity, Business Idanimo gives lenders, banks, fintechs, audit firms, and investment companies the tools to collect, analyse, verify, score, and act on customer financial data.

The platform is used daily by credit officers, analysts, compliance teams, and administrators. The design language must carry forward the Idanimo brand identity established on the consumer side while shifting tone — from empowering and personal to precise, trustworthy, and institutional.

---

## 2. Design Language

### 2.1 Brand Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg-deep` | `#02111A` | Page backgrounds, sidebar |
| `--bg-surface` | `#0D1E26` | Cards, panels, modals |
| `--bg-subtle` | `#F5F7F4` | Light-mode content areas (main workspace) |
| `--brand-primary` | `#1B6B3A` | Primary actions, badges, active states |
| `--brand-accent` | `#F5A623` | CTAs, highlights, warnings |
| `--brand-accent-soft` | `#FFF3DC` | Accent backgrounds, chips |
| `--text-primary` | `#0D1E26` | Body text on light surfaces |
| `--text-secondary` | `#5C6B73` | Captions, labels, metadata |
| `--text-inverse` | `#FFFFFF` | Text on dark surfaces |
| `--border` | `#E2E8E4` | Dividers, input borders |
| `--border-dark` | `#1E3040` | Borders on dark surfaces |
| `--destructive` | `#C0392B` | Errors, delete actions, risk flags |
| `--success` | `#27AE60` | Positive indicators, completed states |
| `--warning` | `#E67E22` | Medium-risk flags |
| `--info` | `#2980B9` | Informational, neutral highlights |

### 2.2 Typography

- **Display / Headers:** `Syne` (700) — used for page titles, section headings, score displays
- **Body / UI:** `DM Sans` (400, 500, 600) — all body copy, labels, table content, form fields
- **Data / Mono:** `JetBrains Mono` (400) — transaction IDs, account numbers, API keys, code

Type scale:
- `--text-xs`: 11px / DM Sans 400 — table captions, metadata
- `--text-sm`: 13px / DM Sans 400 — secondary labels, helper text
- `--text-base`: 15px / DM Sans 400 — body copy
- `--text-md`: 17px / DM Sans 500 — card titles, field labels
- `--text-lg`: 20px / Syne 700 — section headings
- `--text-xl`: 26px / Syne 700 — page titles
- `--text-2xl`: 36px / Syne 700 — score displays, key metrics
- `--text-3xl`: 48px / Syne 700 — hero numbers

### 2.3 Layout System

The platform uses a **three-panel shell**:

```
┌──────────────┬──────────────────────────────────┬────────────────────┐
│  LEFT SIDEBAR│        MAIN CONTENT AREA          │  RIGHT CONTEXT     │
│  240px fixed │        flex-grow                  │  PANEL 320px       │
│              │                                    │  (contextual)      │
│  Navigation  │  Primary workspace                │  AI Chat / Details │
│  Org branding│  (tables, profiles, workspaces)   │  Actions / Summary │
│              │                                    │                    │
└──────────────┴──────────────────────────────────┴────────────────────┘
```

- Left sidebar: dark (`--bg-deep`), persistent navigation
- Main content: light (`--bg-subtle`), scrollable workspace
- Right panel: white, contextual — appears only in relevant views (Borrower Profile, Financial Workspace)

### 2.4 Component Tokens

- `--radius-sm`: 6px — chips, badges, input fields
- `--radius-md`: 10px — cards, dropdowns, modals
- `--radius-lg`: 16px — modal overlays, large panels
- `--shadow-card`: `0 1px 4px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.05)`
- `--shadow-modal`: `0 8px 40px rgba(0,0,0,0.18)`

---

## 3. Application Shell

### 3.1 Left Sidebar (Persistent)

**Dark sidebar — `--bg-deep`**

Structure (top to bottom):
1. **Org Logo + Name** — top of sidebar, institution's logo (uploaded during onboarding), organisation name below in `--text-inverse` / `--text-sm`
2. **Navigation Links** — icon + label format, active state uses `--brand-primary` left border + slightly lighter bg
3. **Bottom section** — User avatar + name, Settings link, Logout

Navigation items:
- Overview (dashboard icon)
- Borrowers (people icon)
- Invitations (mail icon)
- Team (users icon)
- Configuration (sliders icon)
- API Keys (code icon) — shown only for Admin role
- Billing (credit card icon) — shown only for Admin role

### 3.2 Top Bar

**Light top bar on main content area**

- Left: Page title (current section name) — `--text-xl` / Syne
- Right: Search (global borrower search), Notification bell, User avatar with role badge

### 3.3 Role-Based Access States

Roles: `Administrator`, `Credit Officer`, `Analyst`, `Auditor`, `Viewer`

Visibility rules:
- `Administrator` — full access to all sections including Configuration, API Keys, Billing, Team
- `Credit Officer` — Borrowers, Invitations, Financial Workspace. Cannot see Team or API Keys
- `Analyst` — Borrowers (read), Financial Workspace (read). Cannot invite or delete
- `Auditor` — Financial Workspace, Classified Transactions, Statement Integrity only. Read-only
- `Viewer` — Overview dashboard metrics only. No access to individual borrower data

---

## 4. Flows & Screen Specifications

---

### FLOW 1: Institution Onboarding

**Purpose:** First-time setup of an institution's Business Idanimo account.
**Entry:** Idanimo team creates account and sends admin invite link.
**Actor:** Institution Administrator

#### Screen 1.1 — Accept Invitation

Full-screen centered layout. Dark background (`--bg-deep`). Idanimo wordmark top-left.

Content:
- Headline: "You've been invited to Business Idanimo"
- Sub: "{Institution Name} has set up an account. Create your admin credentials to get started."
- Fields: Full Name, Work Email (pre-filled, read-only), Password, Confirm Password
- CTA: "Create Account" — `--brand-primary` button, full width
- Below CTA: "By continuing, you agree to Idanimo's Terms of Service"

Validation:
- Password min 8 chars, must contain uppercase, number, special character
- Password match check before CTA activates

#### Screen 1.2 — Business Configuration Wizard

Multi-step wizard. 4 steps shown as a horizontal progress indicator.

**Step 1: Organisation Profile**
- Fields: Organisation Legal Name, Industry (dropdown), Website, Country (pre-filled: Nigeria), Phone Number
- Upload: Organisation Logo (drag & drop, accepts PNG/JPG, max 2MB, preview shown inline)
- CTA: "Continue"

**Step 2: Business Context**
Card-based selections + text fields.

- "Describe your primary customer:" — pill selections: Salary Earners, Self-employed, SME Owners, Students, All Segments
- "What is your primary lending product?" — pill selections: Personal Loans, Business Loans, BNPL, Invoice Financing, Mortgage, Microfinance
- "What is your risk appetite?" — slider from Conservative to Aggressive with 5 notches
- "Typical loan size range" — two number inputs: Min / Max (₦ formatted)
- CTA: "Continue"

**Step 3: Risk Gates**
Pre-built gate templates the institution can toggle on/off. Each gate is a card with:
- Icon + Gate Name + Short description
- Toggle switch (on by default for high-risk ones)

Default gate list:
- Gambling transactions exceed 5% of monthly spend
- Negative closing balance in 3+ consecutive months
- Large unexplained deposits (>200% of average monthly income)
- High debt-service ratio (>40% of income to repayments)
- Frequent ATM cash withdrawals (>10x per month)
- Salary inconsistency (>30% variance month-over-month)
- Statement submitted is less than 3 months old

Below toggles: "Add Custom Gate" button — opens inline form: Gate Name, Condition Description, Severity (Low / Medium / High dropdown)

CTA: "Continue"

**Step 4: Invite Team**
- Heading: "Invite your team (optional — you can do this later)"
- Repeatable row: Email input + Role dropdown (Administrator / Credit Officer / Analyst / Auditor / Viewer) + Remove row icon
- "Add Another" link below
- CTA: "Finish Setup"

#### Screen 1.3 — Setup Complete

Centered confirmation screen. Brand illustration (abstract lock/key icon in `--brand-primary`).

Content:
- Headline: "You're all set, {First Name}."
- Sub: "Your workspace is ready. Start by inviting borrowers or exploring your dashboard."
- Two buttons side by side: "Go to Dashboard" (primary), "Invite Borrowers" (outlined)

---

### FLOW 2: Overview Dashboard

**Purpose:** At-a-glance operational view of institutional activity.
**Actor:** All roles (data visible depends on role)

#### Screen 2.1 — Overview Dashboard

Three-panel shell. No right context panel on this screen.

**Top stats row — 4 metric cards:**
Each card: Icon, metric label, large number (`--text-2xl`), trend indicator (green up arrow / red down arrow + % vs last 30 days)

Cards:
1. Analyses Completed (this month)
2. Active Borrowers
3. Invitations Sent
4. Statements Processed

**Middle section — two columns:**

Left (60%): "Recent Activity" — a timeline feed of recent events
Each item: Avatar/icon, event description, time ago, status badge
Events: "Analysis completed for Adebayo Okafor", "Invitation sent to ngozi@...", "New team member joined", "Risk gate triggered for..."

Right (40%): "Risk Distribution" — donut chart showing breakdown of borrowers by risk level (High / Medium / Low / Pending)

**Bottom section:** "Recent Analyses" table
Columns: Borrower Name, Bank, Statements, Idanimo Score, Risk Level, Status, Date, Actions
Rows: 5 most recent. "View all" link to Borrowers list.

Status badges:
- `Complete` — green pill
- `Running` — yellow pill with pulse animation
- `Pending` — grey pill
- `Failed` — red pill

---

### FLOW 3: Borrower Management

**Purpose:** Full lifecycle management of all borrowers in the institution.
**Actor:** Administrator, Credit Officer, Analyst

#### Screen 3.1 — Borrower List

Full-width table view.

**Above table:**
- Page title: "Borrowers"
- Search input: "Search by name, email, or account..."
- Filters: Status (dropdown), Risk Level (dropdown), Date Range (date picker), Bank (dropdown)
- Right: "Invite Borrower" button (`--brand-accent` background, dark text)

**Table columns:**
Borrower (name + email), Status (badge), Risk Level (coloured indicator), Idanimo Score, Banks (stacked bank logos), Statements, Last Updated, Actions (View button)

**Status badge values and colours:**
- `Invited` — grey
- `Registered` — blue
- `KYC In Progress` — yellow
- `Documents Pending` — orange
- `Analysis Running` — yellow + pulse
- `Analysis Complete` — green

**Empty state:**
Centred illustration, "No borrowers yet", "Start by sending your first invitation", "Invite Borrower" button.

**Pagination:** Standard page controls, rows per page selector (10 / 25 / 50)

#### Screen 3.2 — Invite Borrower Modal

Modal overlay (centred, `--radius-lg`, `--shadow-modal`)

Header: "Invite a Borrower" with close icon

Fields:
- Full Name (text)
- Email Address (email)
- Loan Reference / ID (optional, text) — "Internal reference for your records"
- Requested Documents (multi-select chips): Bank Statement, Investment Records, Asset Documents, Additional Notes
- Personal Message to Borrower (textarea, optional) — shown in the invitation email

Preview section below: "Invitation Preview" — shows a simplified preview of the email the borrower will receive, branded with the institution's logo.

Footer: "Cancel" (text button) | "Send Invitation" (`--brand-primary` button)

#### Screen 3.3 — Borrower Profile

Three-panel shell with right context panel active.

**Left sidebar:** unchanged navigation

**Main area — Profile header:**
- Avatar (initials-based, generated from name), Full Name (`--text-xl`), Email
- Status badge (current status in pipeline)
- Sub-line: Date invited, Invited by (team member name)
- Tab bar below header: Overview | Documents | Analysis | Activity Log

**Tab: Overview**
Two-column layout:

Left column — "Identity":
- Name, Email, Phone (if provided), BVN status (verified / unverified badge)
- KYC status card: step tracker showing KYC stages

Right column — "Financial Documents":
Each document row: file type icon, document name (e.g., "Access Bank Statement — Jan 2024"), upload date, file size, Download icon, Delete icon
Below rows: "Request Additional Documents" button

**Tab: Analysis**
— Links to Financial Intelligence Workspace (Screen 4.x)

**Tab: Activity Log**
Chronological list of all events related to this borrower: invitation sent, document uploaded, analysis started, analysis completed, risk flag triggered, etc.

**Right context panel — "Quick Actions":**
- "Run New Analysis" button
- "Request Documents" button
- "Download Report" (dropdown: PDF / Excel)
- "Send Message" button
- Danger zone: "Remove Borrower" (red text button)

---

### FLOW 4: Financial Intelligence Workspace

**Purpose:** The primary decision-making interface for analysing a specific borrower.
**Entry:** From Borrower Profile > Analysis tab, or "View" in recent analyses table.
**Actor:** Credit Officer, Analyst, Auditor

This is the most complex and important screen set. It mirrors the structure of the consumer report but is significantly more detailed and institution-oriented.

#### Screen 4.1 — Workspace Shell

Three-panel shell. Right panel = AI Borrower Chat.

**Sub-navigation tabs (below top bar, above content):**
Executive Summary | Income Analysis | Expense Analysis | Cash Flow | Transaction Trace | Statement Integrity | Classified Transactions | AI Recommendation

Report context bar (just below tabs):
- Borrower name + report period (e.g., "Ngozi Eze — Jan 2024 to Dec 2024")
- Statement count (e.g., "3 statements analysed")
- "Download Report" button, "Share" button (generates secure link)
- Multi-statement toggle: if multiple statements uploaded, a bank selector filter appears here

#### Screen 4.2 — Executive Summary Tab

**Score Row — 4 score cards in a horizontal row:**

Card 1: **Idanimo Score**
- Large gauge chart (semicircle), score value (`--text-3xl`), out of 850
- Colour: red (0–300), orange (301–500), yellow (501–650), green (651–850)
- Below gauge: Score label (High Risk / Medium Risk / Low Risk / Trusted)

Card 2: **Credit Bureau Score**
- Same gauge treatment
- Source label: "CRC / FirstCentral" (placeholder)
- "Not available" state if bureau lookup not yet done

Card 3: **Affordability Score**
- Number with subtitle: "Estimated repayment capacity"
- Value displayed as ₦ monthly amount

Card 4: **Confidence Score**
- Percentage (0–100%)
- Sub-label: "Analysis confidence based on data completeness"
- Info tooltip explaining what affects this score

**Idanimo Insight Panel (below score row):**
AI-generated text summary. Card with subtle `--brand-primary` left border.
Contains 4–6 bullet points covering: income stability, cash flow, debt behaviour, risk highlights.
Toggle: "Expand full insight"

**Key Metrics row (below Insight):**
Horizontal strip of 5 data chips:
- Avg Monthly Income
- Avg Monthly Spend
- Closing Balance (most recent)
- Debt Service Ratio
- Savings Rate

**Scoring Dimensions (below key metrics):**
Table layout with 5 rows:
| Dimension | Score | Visual Bar | Interpretation |
|---|---|---|---|
| Income Stability | 22/100 | Red bar | Irregular, single-source |
| Expense Discipline | 28/100 | Red bar | Excessive discretionary |
| Liquidity Management | 20/100 | Red bar | Frequent near-zero balance |
| Debt Service Capacity | 35/100 | Orange bar | High debt ratio |
| Financial Engagement | 62/100 | Green bar | Active investor |

**Behavioural Risk Flags (below scoring):**
Tag cloud of flagged behaviours. Each tag: icon + label + severity colour (red = high, orange = medium, yellow = low).

Examples:
- "Gambling activity detected" (red)
- "100% income from single source" (orange)
- "Overdraft facility in continuous use" (red)
- "Airtime reseller signal detected" (yellow)
- "End-of-month negative balance pattern" (orange)

Clicking a flag opens a side drawer with detail: transactions that triggered it, explanation, recommendation.

#### Screen 4.3 — Income Analysis Tab

**Income Sources table:**
Columns: Source Name, Classification (Salary / Business / Transfer / Investment / Unknown), Regularity, Monthly Average, Total (in period), Confidence
Each row has a sub-row that expands to show individual transactions that make up that income source.

**Monthly Income Chart:**
Bar chart — each bar = monthly total income. Colour-coded by income type (stacked bars). Time axis = months in analysis window.

**Income Classification breakdown:**
Donut chart + legend: Formal Employment / Informal Business / Investment / P2P Transfers / Unclassified

**Insight callout:**
"Verified income represents {X}% of total inflows. {Y}% of inflows are from unclassified peer-to-peer transfers."

#### Screen 4.4 — Expense Analysis Tab

**Spending Categories table:**
Same structure as income table but for outflows.

**Monthly Spending Chart:**
Stacked bar chart by category.

**Top Counterparties (outflows):**
Table: Name, Transaction Count, Total Amount, Category, Risk Signal (yes/no)

**Recurring Obligations:**
Card list: each card = a detected recurring payment (e.g., rent, DSTV, loan repayments, subscriptions). Shows: name, monthly amount, detection confidence, last 6-month history (small sparkline).

#### Screen 4.5 — Cash Flow Tab

**Monthly Balance Trajectory:**
Line chart. X = months, Y = balance. Shows: Opening balance, closing balance, net movement per month.

**Cash Flow Summary table:**
Monthly rows: Month | Opening Balance | Total Inflow | Total Outflow | Net | Closing Balance

**Liquidity Risk indicators:**
- Days in negative balance (per month)
- Overdraft utilisation (if applicable)
- Average days to near-zero after large deposit

#### Screen 4.6 — Transaction Trace Tab

**Core differentiator screen.**

**Search/Filter bar:**
- Search by name, account number, transaction description
- Filter by: Amount range, Date range, Direction (inbound/outbound/both)

**Trace Visualisation:**
Network graph (force-directed or tree layout). Central node = primary borrower. Connected nodes = counterparties detected.

Node types:
- **Primary** (dark green, larger) = the borrower
- **Income Source** (blue) = entities that send money in
- **Outflow Destination** (orange) = entities that receive money
- **Circular** (red) = entities that both send and receive (flagged for review)
- **Unknown** (grey) = unresolved entity

Interactions:
- Hover on node: tooltip with name, total flow, transaction count
- Click on node: right panel updates to show all transactions with that entity
- Click on edge: shows the transactions on that specific connection

**Trace Summary panel (below or right of graph):**
- Total unique counterparties detected
- Circular transfer count (flagged)
- Estimated normalised income (after stripping circular flows)
- Hidden obligations detected

#### Screen 4.7 — Statement Integrity Tab

**Per-statement integrity cards:**

Each uploaded statement gets its own card:

Card header: Bank name, statement period, file name, upload date

Card body:
- **Integrity Score** — large number badge (0–100), colour-coded (red < 50, orange 50–70, green > 70)
- **Risk Level** — Low / Medium / High / Critical badge
- **Checks performed** — checklist:
  - ✓ / ✗ Document metadata consistency
  - ✓ / ✗ Balance continuity check
  - ✓ / ✗ Transaction sequence validation
  - ✓ / ✗ Formatting structure integrity
  - ✓ / ✗ Date/time anomaly scan
  - ✓ / ✗ PDF metadata verification
- **Investigation Notes** — text block, AI-generated notes on anomalies found

Flag drawer: if high-risk findings detected, a yellow warning banner at top of card with "View Findings" → opens detail modal with specific anomalies listed.

#### Screen 4.8 — Classified Transactions Tab

Full-width scrollable transaction table. Mirrors consumer dashboard but with additional institution columns.

Columns: Date | TRX ID | Description | Counterparty | Category | Sub-category | Type (Credit/Debit) | Amount | Balance After | Confidence | Status | Flag

Above table:
- Category filter (multi-select), Type filter, Amount range, Date range, Flag filter (Flagged only toggle)
- Export: "Export CSV" / "Export Excel"

Pagination: showing X of Y transactions.

Clicking a row: expands inline to show full transaction metadata + AI classification reasoning.

#### Screen 4.9 — AI Recommendation Tab

**Recommendation card (top):**
Large card with `--brand-primary` header band.
- Headline recommendation: "Approve with Conditions" / "Decline" / "Request Additional Information" / "Approve"
- Confidence percentage
- Recommendation reasoning: 4–6 bullet points

**Risk Gates Evaluation:**
Table showing each configured risk gate:
| Gate | Status | Triggered Value | Threshold | Severity |
|---|---|---|---|---|
| Gambling > 5% spend | ✗ Triggered | 8.3% | 5% | High |
| Debt Service > 40% | ✓ Clear | 32% | 40% | — |

**Supporting Evidence:**
Collapsible sections: Income Evidence | Expense Evidence | Behavioural Evidence | Statement Integrity Evidence
Each section: bullet-point AI-generated evidence items.

**Disclaimer footer:**
"This recommendation is advisory only. Final lending decisions are the sole responsibility of the institution."

---

### FLOW 5: Team Management

**Purpose:** Manage staff who have access to Business Idanimo.
**Actor:** Administrator only

#### Screen 5.1 — Team Members List

Table view.

Columns: Member (name + email + avatar), Role, Date Joined, Last Active, Status (Active/Invited/Suspended), Actions

Above table: "Invite Member" button (opens modal)

**Invite Member Modal:**
Fields: Full Name (optional), Email, Role (dropdown with role descriptions shown as helper text)
CTA: "Send Invite"

**Edit Role:** inline dropdown on each row
**Suspend / Remove:** Actions column dropdown

#### Screen 5.2 — Role Detail / Permissions View

Accessible from Team page, "View Permissions" link.

Matrix view:
Rows = features/screens, Columns = roles. Cells = ✓ (full) / ~ (read-only) / ✗ (no access)

---

### FLOW 6: Business Configuration

**Purpose:** Edit the institution's profile, risk gates, and notification settings.
**Actor:** Administrator

#### Screen 6.1 — Configuration Page

Tabbed interface within the configuration section.

**Tab: Organisation Profile**
- Edit all fields from onboarding Step 1
- Upload new logo
- Save button

**Tab: Business Context**
- Edit lending context, risk appetite from onboarding Step 2
- Save button

**Tab: Risk Gates**
- Same card list from onboarding Step 3
- Add / Edit / Delete custom gates
- Drag-to-reorder priority

**Tab: Notifications**
- Toggle list: notify on analysis complete, notify on risk gate triggered, notify on new team member, weekly digest, monthly report
- Email recipients for each notification type

**Tab: Branding (White-label)**
- Brand colour picker (primary colour for borrower-facing communications)
- Upload header logo for borrower emails
- Custom sender name: "Emails will appear to borrowers as: {Custom Name} via Idanimo"
- Preview button: shows a preview of the branded borrower invitation email

---

### FLOW 7: API Keys

**Purpose:** Generate and manage API credentials for direct integration.
**Actor:** Administrator only

#### Screen 7.1 — API Keys Page

**Environment tabs:** Live | Test

Each key card:
- Key name, creation date, last used date
- Masked key: `sk_live_••••••••••••••••••••••••XXXXX` with "Reveal" button (requires password confirmation)
- Permissions tags: which API endpoints this key can access
- "Revoke" button (destructive, confirmation required)

Above: "Create New Key" button → modal: Key Name, permissions checkboxes (Statement Processing, Classification, Score, Insight, Fraud Detection, Transaction Trace)

Usage section below keys:
- Simple usage metrics: API calls this month, errors, latency average
- Link: "View full API documentation →"

---

### FLOW 8: Borrower Intelligence Chat (Right Panel)

**Persistent in Financial Workspace.**

#### Screen 8.1 — Chat Panel

Panel header: "Ask Idanimo AI" + borrower name context + "Powered by Idanimo Insight" sub-label

**Suggested questions (shown when chat is empty):**
- "Why was this borrower flagged?"
- "What is their actual verified monthly income?"
- "What debt obligations exist?"
- "Summarise the top 3 financial risks."
- "Is this statement authentic?"

Message thread:
- User messages: right-aligned, `--brand-accent-soft` bubble
- AI responses: left-aligned, white card with subtle border
- AI responses may include: formatted lists, inline data tables (mini), highlighted transaction references

Input area:
- Text field: "Ask anything about this borrower's report..."
- Send button (`--brand-primary`)
- Note below: "Responses are generated from this borrower's financial data only."

---

## 5. Empty & Loading States

### Empty States
Every table and list section must have a designed empty state:
- Illustration (simple icon / abstract shape in `--brand-primary` tones)
- Heading: plain statement of what's empty
- Sub-text: one action to resolve it
- CTA button (where applicable)

### Loading States
- **Table loading:** Skeleton rows (animated shimmer)
- **Chart loading:** Grey placeholder shape with shimmer
- **Score loading:** Circular progress spinner inside gauge area
- **Analysis running:** Full-page progress state with step labels (same treatment as consumer processing screen but with institution-appropriate copy)

Analysis processing steps shown in sequence:
1. "Parsing transaction data..."
2. "Classifying transactions..."
3. "Running income verification..."
4. "Calculating Idanimo Score..."
5. "Detecting behavioural patterns..."
6. "Running statement integrity checks..."
7. "Generating recommendations..."
8. "Building your report..."

---

## 6. Modal & Overlay Patterns

All modals:
- Centered overlay with `rgba(0,0,0,0.5)` backdrop
- `--radius-lg` corners, `--shadow-modal`
- Max-width 560px (standard) or 760px (wide, for complex forms)
- Always include: title, close icon (top right), footer with cancel + confirm actions
- Destructive actions: confirm button uses `--destructive`, requires secondary confirmation text input for permanent deletions

Drawer panels (for detail views):
- Slides in from right
- Width: 480px on desktop
- Backdrop does not block main content (overlay only partially dims)

---

## 7. Responsive & Accessibility

- **Minimum supported width:** 1024px (this is a professional B2B tool, no mobile layout required at launch)
- **Tablet (1024–1280px):** Right context panel collapses to a slide-in drawer triggered by a tab/button
- **Keyboard navigation:** All interactive elements reachable via Tab, focus ring visible in `--brand-accent`
- **ARIA labels:** All icon-only buttons must have aria-label
- **Colour contrast:** All text meets WCAG AA (4.5:1 minimum for body, 3:1 for large text)
- **Reduced motion:** Pulse animations and shimmer respect `prefers-reduced-motion`

---

## 8. White-Label Considerations

When an institution has configured white-label branding:
- The institution's primary brand colour replaces `--brand-primary` in borrower-facing surfaces only
- The institution's logo replaces Idanimo logo in borrower-facing communications and the shared report link view
- The internal dashboard always retains Idanimo branding
- A "Powered by Idanimo" attribution appears in small text in the footer of all white-label views
