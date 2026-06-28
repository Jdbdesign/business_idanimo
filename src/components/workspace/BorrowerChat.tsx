import { useMemo, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import {
  buildSystemPrompt,
  sendChatMessage,
  hasApiKey,
  type ChatTurn,
} from "@/lib/anthropic";
import type { AnalysisReport, ChatMessage } from "@/types";

const SUGGESTED = [
  "Why was this borrower flagged?",
  "What is their actual verified monthly income?",
  "What debt obligations exist?",
  "Summarise the top 3 financial risks.",
  "Is this statement authentic?",
];

let idCounter = 0;
const nextId = () => `msg-${idCounter++}`;

/** Renders **bold** segments within a line of assistant text. */
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

function MessageContent({ content }: { content: string }) {
  const lines = content.split("\n").filter((l) => l.trim() !== "");
  return (
    <div className="flex flex-col gap-1.5">
      {lines.map((line, i) => {
        const bullet = /^[-*•]\s+/.test(line);
        return (
          <p key={i} className={bullet ? "flex gap-2" : ""}>
            {bullet && (
              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-current opacity-60" />
            )}
            <span>{renderInline(line.replace(/^[-*•]\s+/, ""))}</span>
          </p>
        );
      })}
    </div>
  );
}

export function BorrowerChat({ report }: { report: AnalysisReport }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);

  const system = useMemo(() => buildSystemPrompt(report), [report]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: nextId(),
      role: "user",
      content: trimmed,
    };
    const baseHistory = messages.filter((m) => !m.error);
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const turns: ChatTurn[] = [...baseHistory, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const reply = await sendChatMessage(system, turns);
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "assistant", content: reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content:
            err instanceof Error
              ? err.message
              : "Something went wrong reaching Idanimo Insight.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        threadRef.current?.scrollTo({
          top: threadRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }

  function retry() {
    // Drop the last (error) message and resend the previous user turn.
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    setMessages((prev) => prev.filter((m) => !m.error));
    if (lastUser) send(lastUser.content);
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border px-5 py-4">
        <h2 className="flex items-center gap-1.5 font-display text-md font-bold text-text-primary">
          <Sparkles size={16} className="text-brand-primary" aria-hidden="true" />
          Ask Idanimo AI
        </h2>
        <p className="text-xs text-text-secondary">
          {report.borrowerName} · Powered by Idanimo Insight
        </p>
      </div>

      {/* Thread */}
      <div ref={threadRef} className="flex-1 overflow-y-auto px-4 py-4">
        {isEmpty ? (
          <div className="flex flex-col gap-2">
            <p className="px-1 text-sm text-text-secondary">
              Suggested questions
            </p>
            {SUGGESTED.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setInput(q)}
                className="rounded-md border border-border bg-white px-3 py-2 text-left text-sm text-text-primary transition-colors hover:border-brand-primary/50 hover:bg-bg-subtle"
              >
                {q}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((m) =>
              m.role === "user" ? (
                <div
                  key={m.id}
                  className="ml-auto max-w-[85%] rounded-md rounded-tr-sm bg-brand-accent-soft px-3 py-2 text-sm text-text-primary"
                >
                  {m.content}
                </div>
              ) : (
                <div
                  key={m.id}
                  className={[
                    "mr-auto max-w-[90%] rounded-md rounded-tl-sm border px-3 py-2 text-sm",
                    m.error
                      ? "border-destructive/30 bg-destructive/5 text-text-primary"
                      : "border-border bg-white text-text-primary",
                  ].join(" ")}
                >
                  <MessageContent content={m.content} />
                  {m.error && (
                    <button
                      type="button"
                      onClick={retry}
                      className="mt-1.5 text-sm font-medium text-destructive hover:underline"
                    >
                      Try again
                    </button>
                  )}
                </div>
              ),
            )}
            {loading && (
              <div
                className="mr-auto flex gap-1 rounded-md rounded-tl-sm border border-border bg-white px-3 py-3"
                aria-label="Idanimo AI is typing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-text-secondary motion-safe:animate-pulse-soft"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-border px-4 py-3">
        {!hasApiKey() && (
          <p className="mb-2 rounded-sm bg-brand-accent-soft px-2.5 py-1.5 text-xs text-[#8a5a00]">
            Demo mode: add VITE_ANTHROPIC_API_KEY to .env.local for live answers.
          </p>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder="Ask anything about this borrower's report..."
            aria-label="Ask a question"
            className="max-h-28 min-h-[40px] flex-1 resize-none rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-brand-primary"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Send message"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-brand-primary text-text-inverse transition-all hover:brightness-110 active:scale-95 disabled:opacity-40"
          >
            <Send size={16} aria-hidden="true" />
          </button>
        </form>
        <p className="mt-2 text-xs text-text-secondary">
          Responses are generated from this borrower's financial data only.
        </p>
      </div>
    </div>
  );
}
