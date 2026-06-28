# Business Idanimo — Implementation Tasks
> Claude Code execution plan. Work through tasks in order. Each task references the relevant section in design.md.

---

## Setup & Foundation

- [x] **T001** — Initialise project with React + TypeScript + Vite. Install Tailwind CSS, configure `tailwind.config.ts` with custom design tokens matching design.md Section 2.
- [x] **T002** — Install and configure fonts: import `Syne` (700), `DM Sans` (400, 500, 600), `JetBrains Mono` (400) from Google Fonts. Define font family tokens in Tailwind config.
- [x] **T003** — Create `/src/styles/tokens.css` — define all CSS custom properties from design.md Section 2.1 (palette) and 2.4 (component tokens).
- [x] **T004** — Create `/src/styles/typography.css` — define type scale classes (`text-xs` through `text-3xl`) with correct font families and weights per design.md Section 2.2.
- [x] **T005** — Install UI dependencies: `lucide-react` (icons), `recharts` (charts), `@radix-ui/react-dialog` (modals), `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-switch`, `@radix-ui/react-select`.
- [x] **T006** — Install `react-router-dom` and set up base routing structure with placeholder routes for all major sections.
- [x] **T007** — Create `/src/types/index.ts` — define TypeScript interfaces for: `Institution`, `Borrower`, `BorrowerStatus`, `TeamMember`, `Role`, `RiskGate`, `AnalysisReport`, `Transaction`, `IncomeSource`, `RiskFlag`, `StatementIntegrity`, `ScoreData`.
- [x] **T008** — Create `/src/data/mock.ts` — comprehensive mock data for all screens: 8–10 borrowers at different statuses, 3 team members, 2 risk gates, 1 full analysis report with transactions, income sources, risk flags, integrity scores.
- [x] **T009** — Create `/src/hooks/useRole.ts` — a hook that returns the current user's role and an `hasAccess(feature: string)` helper. Mock the role as `Administrator` by default, with a dev toggle to switch roles.

---

## Application Shell

- [x] **T010** — Create `/src/components/shell/Sidebar.tsx` — dark sidebar component. Includes: org logo + name area (top), navigation links with icons (active state), user avatar + name + settings + logout (bottom). See design.md Section 3.1.
- [x] **T011** — Add navigation items to Sidebar with role-based visibility: hide "API Keys" and "Billing" for non-Admin roles using `useRole` hook.
- [x] **T012** — Create `/src/components/shell/TopBar.tsx` — page title (left), global search input, notification bell icon, user avatar with role badge (right). See design.md Section 3.2.
- [x] **T013** — Create `/src/components/shell/AppShell.tsx` — three-panel layout wrapper. Left sidebar (240px fixed), main content (flex-grow), optional right panel (320px, conditionally rendered via `showRightPanel` prop). See design.md Section 2.3.
- [x] **T014** — Wire AppShell into the router so all authenticated routes render inside the shell.

---

## Shared Components

- [x] **T015** — Create `/src/components/ui/Badge.tsx` — status badge with variants: `complete`, `running`, `pending`, `failed`, `invited`, `registered`, `kyc`, `documents`, `analysis`, `high-risk`, `medium-risk`, `low-risk`. Pulse animation on `running` and `analysis` variants. Respects `prefers-reduced-motion`.
- [x] **T016** — Create `/src/components/ui/ScoreGauge.tsx` — semicircle gauge chart using SVG. Props: `score`, `max`, `label`. Colour-codes automatically: red (0–300), orange (301–500), yellow (501–650), green (651–850).
- [x] **T017** — Create `/src/components/ui/MetricCard.tsx` — stat card with icon, label, large value, trend indicator (arrow + percentage). Props: `icon`, `label`, `value`, `trend`, `trendDirection`.
- [x] **T018** — Create `/src/components/ui/RiskFlag.tsx` — coloured tag chip with icon and label. Props: `label`, `severity` (`high` | `medium` | `low`). High = red, Medium = orange, Low = yellow. Clickable variant emits `onClick`.
- [x] **T019** — Create `/src/components/ui/SkeletonRow.tsx` and `/src/components/ui/SkeletonCard.tsx` — animated shimmer skeleton components for loading states. Respect `prefers-reduced-motion`.
- [x] **T020** — Create `/src/components/ui/EmptyState.tsx` — reusable empty state. Props: `icon`, `heading`, `subtext`, `ctaLabel`, `onCta`. Centred layout with icon above text.
- [x] **T021** — Create `/src/components/ui/Modal.tsx` — accessible modal wrapper using Radix Dialog. Props: `title`, `wide` (boolean, 760px vs 560px), `children`, `footer`. Always includes close icon button.
- [x] **T022** — Create `/src/components/ui/Drawer.tsx` — right-slide drawer panel. Props: `title`, `children`, `onClose`. 480px width. Partial backdrop.
- [x] **T023** — Create `/src/components/ui/DataTable.tsx` — reusable sortable table. Props: `columns`, `data`, `loading`, `emptyState`, `onRowClick`. Renders skeleton rows when `loading` is true.
- [x] **T024** — Create `/src/components/ui/ScoringBar.tsx` — horizontal bar for scoring dimension display. Props: `label`, `score`, `max`, colour auto-derives from score percentage.
- [x] **T025** — Create `/src/components/ui/StepWizard.tsx` — horizontal step progress indicator. Props: `steps` (array of labels), `currentStep`. Shows step number circles, connecting lines, labels.

---

## Flow 1: Institution Onboarding

- [x] **T026** — Create `/src/pages/onboarding/AcceptInvitation.tsx` — full-screen dark layout. Fields: Full Name, Email (read-only), Password, Confirm Password. Password strength indicator. CTA "Create Account". Terms note below. See design.md Section 4, Screen 1.1.
- [x] **T027** — Add password validation logic: min 8 chars, uppercase, number, special character. Show real-time inline validation messages below password field.
- [x] **T028** — Create `/src/pages/onboarding/BusinessConfig.tsx` — 4-step wizard using `StepWizard` component. Steps: Organisation Profile, Business Context, Risk Gates, Invite Team. See design.md Screen 1.2.
- [x] **T029** — Build Wizard Step 1: Organisation Profile form. Fields: Legal Name, Industry (dropdown with Nigerian industries list), Website, Country (pre-filled Nigeria), Phone. Logo upload with drag & drop, file preview, 2MB limit validation.
- [x] **T030** — Build Wizard Step 2: Business Context. Pill-selection groups for customer type and lending product (multi-select, toggle on click). Risk appetite slider (5 notches, Conservative to Aggressive). Min/Max loan size number inputs with ₦ formatting.
- [x] **T031** — Build Wizard Step 3: Risk Gates. Map over default gates array (from mock data), render each as a toggleable card. "Add Custom Gate" opens an inline collapsible form: Gate Name, Condition, Severity dropdown.
- [x] **T032** — Build Wizard Step 4: Invite Team. Repeatable invitation row: email input + role dropdown. "Add Another" adds a new row. Remove icon on each row. Skip and Finish both proceed.
- [x] **T033** — Create `/src/pages/onboarding/SetupComplete.tsx` — confirmation screen. Brand icon, headline with first name, two action buttons. See design.md Screen 1.3.
- [x] **T034** — Wire up onboarding routing: `/invite/:token` → AcceptInvitation → `/onboarding` → BusinessConfig (4 steps via state) → `/onboarding/complete` → SetupComplete.

---

## Flow 2: Overview Dashboard

- [x] **T035** — Create `/src/pages/dashboard/Overview.tsx` — two-column layout (no right panel). See design.md Screen 2.1.
- [x] **T036** — Render 4 `MetricCard` components in a horizontal row: Analyses Completed, Active Borrowers, Invitations Sent, Statements Processed. Pull values from mock data.
- [x] **T037** — Create `/src/components/dashboard/ActivityFeed.tsx` — timeline list component. Each item: event icon, description text, time-ago string, status badge. Render 8 mock events.
- [x] **T038** — Create `/src/components/dashboard/RiskDistributionChart.tsx` — donut chart using Recharts. Segments: High Risk (red), Medium Risk (orange), Low Risk (green), Pending (grey). Custom legend below chart.
- [x] **T039** — Create `/src/components/dashboard/RecentAnalysesTable.tsx` — table of 5 most recent borrower analyses. Columns: Borrower Name, Bank, Idanimo Score, Risk Level, Status, Date, Actions ("View" button). Use `DataTable` component.
- [x] **T040** — Wire "View" button in recent analyses table to navigate to the borrower's Financial Intelligence Workspace.

---

## Flow 3: Borrower Management

- [x] **T041** — Create `/src/pages/borrowers/BorrowerList.tsx` — full-width borrower table page. See design.md Screen 3.1.
- [x] **T042** — Implement filter bar: search input (filters by name/email), Status dropdown, Risk Level dropdown, Date Range picker, Bank dropdown. All filters work on the mock data array.
- [x] **T043** — Render borrower table with columns: Borrower (name + email), Status badge, Risk Level indicator, Idanimo Score, Banks (bank name abbreviations), Last Updated, Actions ("View"). Use `DataTable`.
- [x] **T044** — Add empty state to borrower list using `EmptyState` component: "No borrowers yet", sub-text, "Invite Borrower" CTA.
- [x] **T045** — Add table pagination: rows-per-page selector (10/25/50), page controls, "Showing X–Y of Z" text.
- [x] **T046** — Create `/src/components/borrowers/InviteBorrowerModal.tsx` — modal with fields: Full Name, Email, Loan Reference (optional), Requested Documents (multi-select chips), Personal Message (textarea). Invitation preview section showing simplified email preview. See design.md Screen 3.2.
- [x] **T047** — Wire "Invite Borrower" button to open `InviteBorrowerModal`. On submit, add mock borrower to list with `Invited` status.
- [x] **T048** — Create `/src/pages/borrowers/BorrowerProfile.tsx` — three-panel shell with right context panel. Profile header with avatar (initials), name, email, status badge, invited date. Tab bar: Overview, Documents, Analysis, Activity Log. See design.md Screen 3.3.
- [x] **T049** — Build Borrower Profile: Overview tab. Two-column: Identity info (left), Financial Documents list (right). KYC step tracker in Identity column. Document rows with download/delete icons.
- [x] **T050** — Build Borrower Profile: Documents tab. Full list of all uploaded documents with filter and sort. "Request Additional Documents" button opens a small modal with a message field.
- [x] **T051** — Build Borrower Profile: Activity Log tab. Chronological list of all borrower events, rendered as timeline feed using `ActivityFeed` component.
- [x] **T052** — Build right context panel for Borrower Profile: "Quick Actions" section with "Run New Analysis", "Request Documents", "Download Report" (dropdown), "Send Message", and "Remove Borrower" (red text).

---

## Flow 4: Financial Intelligence Workspace

- [x] **T053** — Create `/src/pages/workspace/WorkspaceShell.tsx` — workspace layout. Sub-navigation tab bar (8 tabs). Report context bar below tabs (borrower name, period, statement count, Download, Share buttons). Three-panel shell with AI chat right panel. See design.md Screen 4.1.
- [x] **T054** — Render multi-statement bank filter chips in context bar when `statements.length > 1`. Clicking a chip filters all workspace data to that bank's statement.

**Executive Summary Tab:**
- [x] **T055** — Create `/src/pages/workspace/tabs/ExecutiveSummary.tsx`.
- [x] **T056** — Render 4 score cards in a horizontal row using `ScoreGauge`: Idanimo Score, Credit Bureau Score, Affordability Score, Confidence Score. See design.md Screen 4.2.
- [x] **T057** — Build Idanimo Insight panel: card with left `--brand-primary` border, 4–6 AI insight bullet points from mock data. "Expand full insight" toggle shows/hides extra content.
- [x] **T058** — Render Key Metrics row: 5 data chips in a horizontal strip. Values from mock data.
- [x] **T059** — Render Scoring Dimensions using `ScoringBar` component: 5 dimensions with score, colour bar, interpretation label.
- [x] **T060** — Render Behavioural Risk Flags using `RiskFlag` component. Map over flags array from mock data. Clicking a flag opens `Drawer` with detail: triggering transactions list, explanation text, recommendation text.

**Income Analysis Tab:**
- [x] **T061** — Create `/src/pages/workspace/tabs/IncomeAnalysis.tsx`.
- [x] **T062** — Build Income Sources table. Columns: Source Name, Classification, Regularity, Monthly Average, Total, Confidence. Expandable rows that show individual transactions.
- [x] **T063** — Build Monthly Income Chart using Recharts `BarChart`. Stacked bars by income type. X-axis = months, Y-axis = ₦ amounts with compact formatting (e.g. ₦122K).
- [x] **T064** — Build Income Classification donut chart using Recharts `PieChart`. 5 segments with custom legend.
- [x] **T065** — Add insight callout card below charts with dynamic text from mock data.

**Expense Analysis Tab:**
- [x] **T066** — Create `/src/pages/workspace/tabs/ExpenseAnalysis.tsx`.
- [x] **T067** — Build Spending Categories table. Same expandable row structure as income table.
- [x] **T068** — Build Monthly Spending stacked bar chart using Recharts.
- [x] **T069** — Build Top Counterparties (outflows) table. Columns: Name, Transaction Count, Total Amount, Category, Risk Signal.
- [x] **T070** — Build Recurring Obligations card list. Each card: name, monthly amount, confidence badge, 6-point sparkline using Recharts `LineChart` (tiny, no axes). From mock data.

**Cash Flow Tab:**
- [x] **T071** — Create `/src/pages/workspace/tabs/CashFlow.tsx`.
- [x] **T072** — Build Monthly Balance Trajectory line chart using Recharts `LineChart`. Shows opening balance, closing balance, net movement per month. Custom tooltip.
- [x] **T073** — Build Cash Flow Summary table. Columns: Month, Opening Balance, Total Inflow, Total Outflow, Net, Closing Balance. Rows with conditional colouring (net positive = green text, negative = red).
- [x] **T074** — Build Liquidity Risk section: 3 metric chips showing days in negative balance, overdraft utilisation %, average days to near-zero after deposit.

**Transaction Trace Tab:**
- [x] **T075** — Create `/src/pages/workspace/tabs/TransactionTrace.tsx`.
- [x] **T076** — Build search/filter bar: text search, amount range inputs, date range picker, direction filter (All / Inbound / Outbound).
- [x] **T077** — Build Transaction Trace network visualisation using D3.js force-directed graph. Nodes: primary borrower (dark green, large), income sources (blue), outflow destinations (orange), circular entities (red), unknown (grey). Edges weighted by transaction volume.
- [x] **T078** — Implement node hover tooltip: name, total flow (formatted ₦), transaction count.
- [x] **T079** — Implement node click: updates right panel (or a below-graph panel on this tab) to show all transactions with that entity in a mini table.
- [x] **T080** — Build Trace Summary panel below graph: total counterparties, circular transfer count, normalised income estimate, hidden obligations detected. Values from mock data.

**Statement Integrity Tab:**
- [x] **T081** — Create `/src/pages/workspace/tabs/StatementIntegrity.tsx`.
- [x] **T082** — For each statement in mock data, render an integrity card. Card: bank name + period header, Integrity Score badge (large, colour-coded), Risk Level badge, checks checklist (pass/fail icons), investigation notes text. See design.md Screen 4.7.
- [x] **T083** — For statements with risk findings, add a yellow warning banner at top of card with "View Findings" button that opens `Modal` with detailed anomalies list.

**Classified Transactions Tab:**
- [x] **T084** — Create `/src/pages/workspace/tabs/ClassifiedTransactions.tsx`.
- [x] **T085** — Build full transactions table. Columns: Date, TRX ID (JetBrains Mono font), Description, Counterparty, Category, Sub-category, Type (Credit/Debit coloured text), Amount, Balance After, Confidence, Status, Flag icon. See design.md Screen 4.8.
- [x] **T086** — Add filter bar: Category multi-select, Type filter, Amount range, Date range, "Flagged Only" toggle. All filter the transactions array.
- [x] **T087** — Add "Export CSV" and "Export Excel" buttons above table. CSV export generates a downloadable file from the mock data.
- [x] **T088** — Implement expandable row on click: shows full transaction metadata (channel, reference, narration, timestamp) + AI classification reasoning paragraph. Animate expand/collapse.

**AI Recommendation Tab:**
- [x] **T089** — Create `/src/pages/workspace/tabs/AIRecommendation.tsx`.
- [x] **T090** — Build recommendation card: header band, headline decision text, confidence %, reasoning bullet list. See design.md Screen 4.9.
- [x] **T091** — Build Risk Gates Evaluation table. Columns: Gate Name, Status (triggered/clear icon), Triggered Value, Threshold, Severity. Triggered rows highlighted with subtle red background.
- [x] **T092** — Build Supporting Evidence section. 4 collapsible accordion items: Income Evidence, Expense Evidence, Behavioural Evidence, Statement Integrity Evidence. Each contains bullet list of AI-generated evidence items from mock data.
- [x] **T093** — Add disclaimer footer text in `--text-secondary` italic style.

---

## Flow 4 Right Panel: Borrower Intelligence Chat

- [x] **T094** — Create `/src/components/workspace/BorrowerChat.tsx` — right panel AI chat component. Header: "Ask Idanimo AI" + borrower name + "Powered by Idanimo Insight" sub-label. See design.md Screen 8.1.
- [x] **T095** — Render suggested question chips when message history is empty. Clicking a chip populates the input field.
- [x] **T096** — Build message thread display: user messages (right-aligned, accent-soft background), AI responses (left-aligned, white card). Support markdown-style bold in AI responses.
- [x] **T097** — Wire chat to Anthropic API (`claude-sonnet-4-6`) with a system prompt that includes the mock borrower's financial data as context. See Anthropic API integration pattern.
- [x] **T098** — Add "Responses are generated from this borrower's financial data only." note below input.
- [x] **T099** — Add loading state in chat: animated typing indicator (3 dots) while waiting for AI response.
- [x] **T100** — Handle API errors in chat: show error message in thread with "Try again" link.

---

## Flow 5: Team Management

- [x] **T101** — Create `/src/pages/team/TeamList.tsx` — team members table page. Columns: Member (avatar + name + email), Role, Date Joined, Last Active, Status, Actions. See design.md Screen 5.1.
- [x] **T102** — Build "Invite Member" modal. Fields: Full Name (optional), Email, Role dropdown (with helper text describing each role's access level). "Send Invite" CTA.
- [x] **T103** — Implement inline role editing: clicking the role badge in the table opens a dropdown to change role. Updates mock data.
- [x] **T104** — Implement Suspend / Remove actions: Actions column three-dot dropdown menu. Remove requires confirmation modal with secondary text input "Type REMOVE to confirm".
- [x] **T105** — Create `/src/pages/team/RolePermissions.tsx` — permissions matrix page. Rows = features, Columns = roles. Cells: full access (✓ green), read-only (~, yellow), no access (✗, red). See design.md Screen 5.2.

---

## Flow 6: Business Configuration

- [x] **T106** — Create `/src/pages/config/Configuration.tsx` — tabbed configuration page. 5 tabs: Organisation Profile, Business Context, Risk Gates, Notifications, Branding. See design.md Screen 6.1.
- [x] **T107** — Build Organisation Profile tab: all fields from onboarding Step 1, editable. Logo upload with existing logo preview. "Save Changes" button.
- [x] **T108** — Build Business Context tab: all selections from onboarding Step 2, pre-populated from saved state. "Save Changes" button.
- [x] **T109** — Build Risk Gates tab: same card list as onboarding Step 3. Add drag-to-reorder (using mouse drag, no external library needed for basic implementation). "Add Custom Gate" inline form. Edit and Delete icons on each custom gate.
- [x] **T110** — Build Notifications tab: toggle list with descriptions. Email recipient input fields (comma-separated or add-chip). "Save Preferences" button.
- [x] **T111** — Build Branding tab: brand colour picker (native `<input type="color">` styled to match UI), logo upload, custom sender name field. "Preview Email" button opens a modal showing a mock borrower invitation email rendered with the custom branding.

---

## Flow 7: API Keys

- [x] **T112** — Create `/src/pages/api/APIKeys.tsx` — API keys management page. Live / Test environment tabs. See design.md Screen 7.1.
- [x] **T113** — Render mock API key cards. Each: key name, creation date, last used, masked key value (`sk_live_•••••XXXXX`), permissions tags, "Revoke" button.
- [x] **T114** — Implement "Reveal" key: clicking shows a password confirmation mini-modal. On confirm, reveals the full key for 30 seconds, then re-masks. Show countdown timer.
- [x] **T115** — Implement "Create New Key" modal: key name field, permissions checklist (6 API types). "Generate Key" CTA. After creation, shows the new key once in a copy-to-clipboard display with warning "This key will not be shown again."
- [x] **T116** — Build API usage metrics section below keys: calls this month (number), error rate (%), average latency (ms). From mock data.

---

## Analysis Processing State

- [x] **T117** — Create `/src/pages/workspace/AnalysisProcessing.tsx` — full-page processing state shown when "Run New Analysis" is triggered.
- [x] **T118** — Render animated progress: large scan icon, percentage counter (animates from 0 to 100 over ~8 seconds for demo), step label that changes through 8 processing steps. Progress bar below. See design.md Section 5.
- [x] **T119** — After animation completes, auto-redirect to the Financial Intelligence Workspace for that borrower.

---

## Polish & QA

- [x] **T120** — Audit all pages for empty states: every table and list must render `EmptyState` when data array is empty.
- [x] **T121** — Audit all data-loading paths: every async-capable component must render skeleton state (`SkeletonRow` / `SkeletonCard`) while data is loading.
- [x] **T122** — Implement global search (TopBar search input): filters borrowers list by name/email in real-time.
- [x] **T123** — Add notification bell dropdown: shows 3–5 mock notifications (analysis complete, risk gate triggered, team member joined). "Mark all read" link.
- [x] **T124** — Add keyboard navigation audit: Tab through all interactive elements on each page, confirm focus ring is visible and order is logical.
- [x] **T125** — Add `prefers-reduced-motion` media query support: disable all CSS animations and transitions when user has reduced motion enabled.
- [x] **T126** — Verify WCAG AA colour contrast on all text/background combinations. Fix any failing pairs.
- [x] **T127** — Add responsive handling for tablet (1024–1280px): right context panel collapses to a slide-in drawer triggered by a floating "AI Chat" button.
- [x] **T128** — Wire up all "Download Report" buttons to generate a basic PDF using `window.print()` or a mock blob download for demo purposes.
- [x] **T129** — Final routing audit: confirm every navigation link, back button, breadcrumb, and CTA navigates to the correct route.
- [x] **T130** — Final design QA: check every screen against design.md for palette, typography, spacing, and component correctness. Fix any deviations.

---

## Notes for Claude Code

- **No em dashes anywhere** in UI copy or code comments. Use hyphens or restructure sentences.
- **Mock data first:** all data is static/mock. No real API calls except the Borrower Intelligence Chat (T097) which uses the Anthropic API.
- **Feature flags:** role-based access (T009 `useRole` hook) should gate entire nav items and sections, not just hide buttons.
- **₦ formatting:** all Nigerian Naira amounts should use the `₦` symbol with comma-separated thousands and no decimal places for whole numbers (e.g. `₦1,470,000`). For averages, show one decimal (e.g. `₦122.4K`).
- **Date formatting:** use DD Mon YYYY (e.g. `24 Jan 2025`) throughout. No ambiguous MM/DD/YYYY format.
- **Score colours:** Idanimo Score colour-coding is consistent across all uses: 0-300 = `#C0392B` (red), 301-500 = `#E67E22` (orange), 501-650 = `#F5A623` (yellow), 651-850 = `#27AE60` (green).
- **Bank logos:** use coloured text abbreviations as stand-ins (e.g. `GTB`, `ACCESS`, `KUDA`, `ZENITH`) styled as small coloured chips until real logos are available.
- **Transaction IDs:** always render in `JetBrains Mono` font.
- **Confidence scores:** always shown as percentage with a colour: 0-40% red, 41-70% yellow, 71-100% green.
- **All modals** must be closeable via Escape key and clicking the backdrop.
- **Chart tooltips:** all Recharts charts must have custom tooltips with ₦ formatting and proper labels.
