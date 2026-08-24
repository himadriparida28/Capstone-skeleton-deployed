"use client";

import { useState, type FormEvent } from "react";
import PageHeader from "@/components/PageHeader";
import BridgeMark from "@/components/BridgeMark";

type Message = { from: "citizen" | "saathi"; text: string };

const INITIAL_MESSAGES: Message[] = [
  {
    from: "saathi",
    text: "Namaste! I'm Aavedan Saathi. Tell me what's going on and I'll help draft and route your complaint.",
  },
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "citizen", text: draft },
      {
        from: "saathi",
        text: "Got it — this scaffold echoes your message for now. The Gemini-powered classification pipeline connects here in a later phase.",
      },
    ]);
    setDraft("");
  }

  return (
    <div>
      <PageHeader
        eyebrow="AI Assistant"
        title="Aavedan Saathi"
        description="A conversational assistant that classifies your issue, drafts the grievance email, and asks for anything it's missing."
      />
      <div className="mx-auto flex max-w-2xl flex-col px-4 py-10 sm:px-6">
        <div className="flex-1 space-y-4 rounded-lg border border-line bg-paper-raised p-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "citizen" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
                  m.from === "citizen" ? "bg-brass text-paper-raised" : "bg-paper text-ink"
                }`}
              >
                {m.from === "saathi" && (
                  <span className="mb-1 flex items-center gap-1 font-data text-[10px] uppercase tracking-wide text-bridge">
                    <BridgeMark className="h-3 w-5" /> Saathi
                  </span>
                )}
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Describe your issue…"
            className="flex-1 rounded-md border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60"
          />
          <button
            type="submit"
            className="rounded-md bg-brass px-4 py-2 text-sm font-medium text-paper-raised hover:bg-ink transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
