# Product Requirements Document (PRD)
## Business Idanimo
**Version 1.0**

---

## Executive Summary

Business Idanimo is a B2B SaaS and Platform-as-a-Service (PaaS) platform that enables lenders, financial institutions, investment firms, audit firms, and other organizations to make better financial decisions through advanced financial data aggregation, analysis, scoring, and intelligence.

The platform leverages the broader Idanimo ecosystem:

- **Business Idanimo** — B2B SaaS and White-Label Platform
- **Your Idanimo** — Consumer Financial Data Platform
- **Idanimo Score** — Proprietary Financial Risk & Trust Score
- **Idanimo Insight** — AI-Powered Financial Intelligence Engine

Business Idanimo enables institutions to collect customer financial information, analyze financial behavior, detect fraud, assess affordability, evaluate risk, and generate actionable recommendations while allowing borrowers to maintain ownership and control of their data through the Your Idanimo platform.

---

## Vision

To become Africa's financial intelligence infrastructure by enabling trusted, data-driven financial decisions through secure financial data aggregation, analysis, and AI-powered insights.

---

## Problem Statement

Financial institutions face several challenges when assessing borrowers:

- Bank statement reviews are manual and time-consuming
- Financial data is fragmented across multiple institutions
- Fraudulent or manipulated statements are difficult to detect
- Traditional credit scores provide limited context
- Institutions have different lending criteria and risk appetites
- Borrowers often struggle to demonstrate their true financial position

Current solutions focus primarily on statement parsing and credit checks. Business Idanimo aims to provide a comprehensive financial intelligence platform that delivers deeper insights into a customer's actual financial health and behavior.

---

## Product Ecosystem

### Business Idanimo

Business Idanimo is the institutional platform used by lenders and organizations.

It provides:

- Borrower onboarding
- Financial analysis
- Credit assessment
- Risk scoring
- Fraud detection
- Transaction intelligence
- Team collaboration
- API integrations
- White-label deployment

### Your Idanimo

Your Idanimo is the consumer-facing platform.

It enables users to:

- Create an account
- Complete KYC
- Upload financial documents
- Connect financial accounts
- Manage consent
- View institutions with access to their information
- Manage financial assets
- Maintain a portable financial identity

### Idanimo Score

Idanimo Score is the proprietary scoring framework.

The score combines:

- Income stability
- Cash flow behavior
- Debt obligations
- Transaction patterns
- Financial consistency
- Asset ownership
- Statement authenticity
- Behavioral indicators

The score provides a broader view of financial health than traditional credit scoring systems.

### Idanimo Insight

Idanimo Insight is the intelligence layer powering the platform.

Capabilities include:

- Transaction classification
- Financial summarization
- Income verification
- Expense analysis
- Risk analysis
- Fraud detection
- Statement integrity assessment
- Net worth estimation
- Recommendation generation
- AI-powered financial questioning

---

## Target Customers

### Primary Customers

- Commercial Banks
- Digital Lenders
- Microfinance Banks
- Credit Providers
- Fintech Companies

### Secondary Customers

- Audit Firms
- Investment Firms
- Wealth Managers
- Insurance Companies
- Enterprise Finance Teams

---

## Business Model

### SaaS Platform

Organizations subscribe to Business Idanimo and access the platform through a web dashboard.

### White Label Platform

Organizations can fully customize the platform with:

- Custom branding
- Custom domains
- Customized borrower experiences
- Branded email communications
- Institution-specific workflows

### API Platform

Organizations can integrate directly with Idanimo APIs.

Available APIs include:

- Statement Processing API
- Transaction Classification API
- Idanimo Score API
- Idanimo Insight API
- Fraud Detection API
- Transaction Trace API

---

## Core User Journey

### Institution Journey

#### Step 1: Institution Onboarding

Initially performed manually by the Idanimo team.

Required information:

- Organization details
- Compliance information
- Branding assets
- Authorized users
- Commercial agreement

#### Step 2: Business Configuration

Institutions configure their organization profile.

**Business Context**

The institution describes:

- Customer profile
- Lending strategy
- Risk appetite
- Decision criteria
- Required insights

Business Idanimo uses this information to personalize analysis and recommendations.

**Risk Gates**

Institutions define custom red flags.

Examples:

- Excessive gambling transactions
- Large unexplained deposits
- High debt burden
- Frequent cash withdrawals
- Negative cash flow trends

Risk gates become part of the institution's analytical framework.

#### Step 3: Team Management

Administrators can:

- Invite staff
- Assign permissions
- Manage organizational access

Roles may include:

- Administrator
- Credit Officer
- Analyst
- Auditor
- Viewer

#### Step 4: Borrower Invitation

Institutions invite borrowers through the platform.

Invitation includes:

- Institution branding
- Personalized message
- Request details
- Onboarding instructions

Borrowers receive a secure onboarding link.

---

### Your Idanimo Borrower Journey

#### Invitation & Registration

The borrower receives an invitation from a participating institution.

The borrower:

- Creates a Your Idanimo account
- Completes identity verification
- Consents to data sharing

#### Financial Data Submission

The borrower can:

- Upload bank statements
- Connect bank accounts
- Upload supporting documents
- Upload asset information
- Connect future investment accounts

#### Consent Management

Borrowers can see:

- Institutions with access
- Connected accounts
- Active permissions
- Historical permissions

Borrowers maintain control over who can access their information.

---

## Business Idanimo Dashboard

### Overview Dashboard

Provides organizational metrics.

Metrics include:

- Analyses completed
- Statements processed
- Active borrowers
- Invitations sent
- API consumption
- Team members
- Processing volume

---

### Borrower Management

#### Borrower List

Displays all borrowers and their status.

Statuses include:

- Invited
- Registered
- KYC In Progress
- Documents Pending
- Analysis Running
- Analysis Complete

#### Borrower Profile

The borrower profile serves as the institution's central workspace.

Displays:

- Identity information
- Uploaded documents
- Verification status
- Connected accounts
- Missing requirements
- Analysis status

---

### Financial Intelligence Workspace

This is the primary decision-making interface.

#### Executive Summary

Displays:

**Idanimo Score**
Proprietary financial trust and risk score.

**Credit Bureau Score**
External bureau score.

**Affordability Score**
Estimated repayment capacity.

**Confidence Score**
Measures confidence in the generated analysis.

#### Idanimo Insight

Provides AI-generated financial intelligence.

Insights include:

- Income analysis
- Expense behavior
- Financial trends
- Cash flow consistency
- Debt obligations
- Risk indicators
- Asset position
- Net worth estimates

#### Transaction Classification

Every transaction is automatically categorized.

Examples:

- Salary
- Business Income
- Transfers
- Utilities
- Transport
- Food
- Investments
- Debt Repayments
- Savings

Institutions can review classified transactions in detail.

#### Transaction Trace

**Core Differentiator**

Transaction Trace allows institutions to follow money movement across multiple accounts belonging to the same individual.

Capabilities include:

- Source tracing
- Destination tracing
- Account relationship mapping
- Money flow visualization
- Circular transfer detection
- Income normalization

Benefits:

- Reveals true income
- Detects inflated cash flow
- Identifies hidden obligations
- Improves affordability analysis

#### Statement Integrity Analysis

Each uploaded statement receives a Statement Integrity Assessment.

The system evaluates:

- Document consistency
- Structural anomalies
- Metadata irregularities
- Formatting inconsistencies
- Potential manipulation indicators

Outputs:

- Integrity Score
- Risk Level
- Investigation Notes

This allows institutions to identify potentially altered statements.

#### AI Recommendation Engine

Business Idanimo provides recommendations based on:

- Idanimo Score
- Idanimo Insight
- Institution-specific risk gates
- Borrower financial behavior
- Fraud indicators

Recommendations remain advisory. Final decisions remain with the institution.

#### Borrower Intelligence Chat

Institutions can interact with an AI assistant specific to each borrower.

Example questions:

- Why was this borrower flagged?
- What is their actual monthly income?
- What debt obligations exist?
- Explain cash flow trends.
- Summarize financial risks.

Responses are generated using borrower-specific data.

---

## Future Capabilities

### Asset Intelligence

Borrowers can upload:

- Property ownership records
- Vehicle documentation
- Business assets
- Investment portfolios

The platform will incorporate assets into net worth calculations.

### Investment Intelligence

Future integrations will aggregate:

- Brokerage accounts
- Investment portfolios
- Mutual funds
- Savings products

This creates a more complete financial profile.

---

## Success Metrics

### Product Metrics

- Institutions onboarded
- Active borrowers
- Statements processed
- API usage

### Business Metrics

- Monthly recurring revenue
- Customer retention
- Revenue per institution

### Intelligence Metrics

- Classification accuracy
- Fraud detection accuracy
- Score predictive performance
- Recommendation effectiveness

---

## Product Scope Statement

Business Idanimo is a financial intelligence platform that enables institutions to collect, analyze, verify, score, and understand customer financial information through the combined capabilities of Your Idanimo, Idanimo Score, and Idanimo Insight.

The platform's purpose is not to make lending decisions, but to provide institutions with the most complete financial intelligence possible to support those decisions.
