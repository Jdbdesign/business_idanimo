import type { AnalysisReport } from "@/types";
import { naira } from "./format";

// The Borrower Intelligence Chat is the only live data path. It calls the
// Anthropic Messages API directly from the browser (with the explicit
// browser-access header). The model is claude-sonnet-4-6.

const MODEL = "claude-sonnet-4-6";
const API_URL = "https://api.anthropic.com/v1/messages";

export function hasApiKey(): boolean {
  return Boolean(import.meta.env.VITE_ANTHROPIC_API_KEY);
}

/** Builds a grounded system prompt from the borrower's analysis report. */
export function buildSystemPrompt(report: AnalysisReport): string {
  const flags = report.riskFlags
    .map((f) => `- ${f.label} (${f.severity}): ${f.explanation}`)
    .join("\n");
  const income = report.incomeSources
    .map(
      (s) =>
        `- ${s.name}: ${s.classification}, ${naira(s.monthlyAverage)}/mo avg, ${s.confidence}% confidence`,
    )
    .join("\n");
  const gates = report.recommendation.gates
    .map(
      (g) =>
        `- ${g.gate}: ${g.triggered ? "TRIGGERED" : "clear"} (${g.triggeredValue} vs ${g.threshold})`,
    )
    .join("\n");

  return `You are Idanimo Insight, an AI assistant for credit officers at a Nigerian financial institution. Answer questions ONLY using the borrower financial data below. Be concise, factual, and specific. Use Nigerian Naira (₦) with comma separators. If the data does not contain the answer, say so plainly. Do not invent figures. Never use em dashes.

BORROWER: ${report.borrowerName}
ANALYSIS PERIOD: ${report.periodStart} to ${report.periodEnd} (${report.statementCount} statements)

SCORES:
- Idanimo Score: ${report.scores.idanimo}/850 (${report.scores.idanimoLabel})
- Credit Bureau Score: ${report.scores.bureau ?? "not available"}
- Affordability: ${naira(report.scores.affordabilityMonthly)}/month
- Confidence: ${report.scores.confidence}%

KEY METRICS:
- Avg monthly income: ${naira(report.keyMetrics.avgMonthlyIncome)}
- Avg monthly spend: ${naira(report.keyMetrics.avgMonthlySpend)}
- Closing balance: ${naira(report.keyMetrics.closingBalance)}
- Debt service ratio: ${report.keyMetrics.debtServiceRatio}%
- Savings rate: ${report.keyMetrics.savingsRate}%

INCOME SOURCES:
${income}

RISK FLAGS:
${flags}

RISK GATES:
${gates}

RECOMMENDATION: ${report.recommendation.decision} (${report.recommendation.confidence}% confidence)`;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

/** Calls the Anthropic Messages API and returns the assistant text. */
export async function sendChatMessage(
  system: string,
  history: ChatTurn[],
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "No API key configured. Add VITE_ANTHROPIC_API_KEY to .env.local to enable live chat.",
    );
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system,
      messages: history.map((t) => ({ role: t.role, content: t.content })),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Anthropic API error (${res.status}). ${detail.slice(0, 200)}`,
    );
  }

  const data = (await res.json()) as {
    content?: { type: string; text?: string }[];
  };
  const text = data.content
    ?.filter((b) => b.type === "text")
    .map((b) => b.text ?? "")
    .join("")
    .trim();

  return text || "No response received.";
}
