"use client";

import { useEffect, useRef, useState } from "react";
import { chatStarters } from "@/data/content";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_LEN = 500;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const q = text.trim().slice(0, MAX_LEN);
    if (!q || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => null);
      const reply: string =
        data?.reply ?? "Sorry, something went wrong. Please try again or email Tushar directly.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "I couldn't reach the server. Please check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ask-tushar-panel"
        className="fixed bottom-[72px] right-4 z-50 min-h-[44px] rounded-full border border-accent bg-accent px-4 py-2 font-mono text-sm font-bold text-accent-fg shadow-lg hover:opacity-90 md:bottom-6"
      >
        {open ? "close" : "> ask tushar"}
      </button>

      {open && (
        <div
          id="ask-tushar-panel"
          role="dialog"
          aria-label="Ask Tushar"
          className="fixed inset-x-2 bottom-[124px] z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xl sm:left-auto sm:right-4 sm:w-[380px] md:bottom-[84px]"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="font-mono text-sm font-bold">
              <span className="text-accent">$</span> ask-tushar
            </p>
            <p className="text-xs text-muted">
              AI answers based only on Tushar&apos;s resume and projects. It can make mistakes.
            </p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm" aria-live="polite">
            {messages.length === 0 && (
              <div className="space-y-2">
                <p className="text-muted">Try one of these:</p>
                {chatStarters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="block min-h-[44px] w-full rounded border border-border px-3 py-2 text-left hover:border-accent hover:text-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : ""}>
                <p
                  className={`inline-block max-w-[90%] whitespace-pre-wrap rounded px-3 py-2 text-left ${
                    m.role === "user" ? "bg-accent text-accent-fg" : "border border-border"
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}
            {loading && <p className="font-mono text-xs text-muted">thinking...</p>}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-border p-3"
          >
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <input
              id="ask-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_LEN}
              placeholder="Ask a question..."
              className="min-h-[44px] flex-1 rounded border border-border bg-bg px-3 text-base focus:border-accent"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="min-h-[44px] rounded border border-accent bg-accent px-4 font-mono text-sm text-accent-fg disabled:opacity-50"
            >
              send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
