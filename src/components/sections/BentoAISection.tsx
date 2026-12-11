"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Award, Cpu, GraduationCap, Loader2, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "Compare Mayank's 3 projects in a table",
  "How did StaySense AI cut pricing error by 40.3%?",
  "Summarize his education, stack & awards",
];

export function BentoAISection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm Mayank's AI Copilot. Ask me anything about **StaySense AI**, **Flowgraph NIDS**, **DeepGuard**, his tech stack, or why he's a strong fit for **Data Scientist** or **Data Analyst** roles.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = { role: "user", content: query };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          messages: nextMessages,
        }),
      });

      const data = await res.json();
      const reply =
        data.reply ||
        data.response ||
        data.text ||
        data.answer ||
        "Sorry, I couldn't generate a response right now. Please try again.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error reaching the AI Copilot. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ask-ai" className="w-full px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
        <span className="swiss-cross -top-[6px] -left-[6px]" />
        <span className="swiss-cross -top-[6px] -right-[6px]" />
        <span className="swiss-cross -bottom-[6px] -left-[6px]" />
        <span className="swiss-cross -bottom-[6px] -right-[6px]" />

        {/* Section Header Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--grid-line)]">
          <div className="md:col-span-8 px-4 sm:px-7 py-5 sm:py-6 md:border-r border-[var(--grid-line)]">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent)] mb-1.5">
              [04 // INTERACTIVE COPILOT &amp; DOSSIER]
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-[var(--text-primary)]">
              ASK MY AI ANYTHING
            </h2>
          </div>
          <div className="md:col-span-4 px-4 sm:px-7 py-4 sm:py-6 flex items-center border-t md:border-t-0 border-[var(--grid-line)] font-mono-tech text-xs text-[var(--text-secondary)]">
            Grounded directly in Mayank&apos;s updated resume, project benchmarks, and engineering stack.
          </div>
        </div>

        {/* Main Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 8 Cols: Gemini AI Chat Terminal */}
          <div className="lg:col-span-8 flex flex-col justify-between lg:border-r border-[var(--grid-line)]">
            <div className="px-4 sm:px-6 py-3 border-b border-[var(--grid-line-subtle)] flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                COPILOT // GEMINI ENGINE
              </span>
              <span>MARKDOWN + TABLES ENABLED</span>
            </div>

            <div
              ref={scrollRef}
              data-lenis-prevent
              className="p-4 sm:p-6 space-y-4 h-[380px] sm:h-[420px] overflow-y-auto overscroll-contain bg-[var(--bg-primary)]"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1">
                    {msg.role === "user" ? "YOU" : "MAYANK.AI"}
                  </span>
                  <div
                    className={`max-w-[92%] sm:max-w-[85%] px-4 py-3 text-sm leading-relaxed border ${
                      msg.role === "user"
                        ? "border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        : "border-[var(--grid-line)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm max-w-none prose-invert text-[var(--text-secondary)] [&_strong]:text-[var(--text-primary)] [&_table]:w-full [&_table]:border-collapse [&_table]:my-2 [&_th]:border [&_th]:border-[var(--grid-line)] [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-mono-tech [&_th]:text-[11px] [&_th]:text-[var(--text-primary)] [&_td]:border [&_td]:border-[var(--grid-line-subtle)] [&_td]:px-2.5 [&_td]:py-1.5 [&_td]:text-xs [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <span>{msg.content}</span>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  QUERYING RESUME CONTEXT...
                </div>
              )}
            </div>

            <div className="border-t border-[var(--grid-line)] p-4 sm:p-5 space-y-3 bg-[var(--bg-surface)]">
              <div className="flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    disabled={loading}
                    className="px-2.5 py-1 border border-[var(--grid-line)] bg-[var(--bg-primary)] font-mono-tech text-[10px] tracking-[0.06em] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-stretch gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about StaySense AI, Flowgraph NIDS, DeepGuard, or skills..."
                  className="flex-1 px-3.5 py-2.5 bg-[var(--bg-primary)] border border-[var(--grid-line)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="px-4 sm:px-5 bg-[var(--accent)] text-[#090909] font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">SEND</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right 4 Cols: Education + Awards + Domain Focus */}
          <div className="lg:col-span-4 border-t lg:border-t-0 border-[var(--grid-line)] divide-y divide-[var(--grid-line)] flex flex-col justify-between">
            {/* Education Cell */}
            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--accent)]">
                <GraduationCap className="w-3.5 h-3.5" />
                // EDUCATION
              </div>
              <div className="space-y-3 text-sm">
                <div className="border-l-2 border-[var(--accent)] pl-3">
                  <div className="text-[var(--text-primary)] font-medium">
                    M.Sc. Computer Science — University of Delhi
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] uppercase mt-0.5">
                    JUL 2026 – EXPECTED JUL 2027 · ONE-YEAR PROGRAMME
                  </div>
                </div>
                <div className="border-l-2 border-[var(--grid-line)] pl-3">
                  <div className="text-[var(--text-primary)] font-medium">
                    B.Sc. (Hons.) Computer Science with Research
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] uppercase mt-0.5">
                    KESHAV MAHAVIDYALAYA, DU · CGPA 7.69/10
                  </div>
                </div>
              </div>
            </div>

            {/* Awards Cell */}
            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--accent)]">
                <Award className="w-3.5 h-3.5" />
                // HONORS &amp; COMPETITIONS
              </div>
              <div className="space-y-3 text-sm">
                <div className="border-l-2 border-[var(--accent)] pl-3">
                  <div className="text-[var(--text-primary)] font-medium">
                    2nd Place — PAN India Web Scraping Challenge
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] uppercase mt-0.5">
                    APRIL 2025 · PYTHON &amp; BEAUTIFULSOUP
                  </div>
                </div>
                <div className="border-l-2 border-[var(--grid-line)] pl-3">
                  <div className="text-[var(--text-primary)] font-medium">
                    Rank 1 — Smart India Hackathon 2024
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] uppercase mt-0.5">
                    COLLEGE ROUND · TEAM DHAROHAR DEVS (5 MEMBERS)
                  </div>
                </div>
              </div>
            </div>

            {/* Core Focus Cell */}
            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--accent)]">
                <Cpu className="w-3.5 h-3.5" />
                // TARGET ROLES &amp; FOCUS
              </div>
              <ul className="space-y-2 font-mono-tech text-xs text-[var(--text-secondary)]">
                <li className="flex justify-between border-b border-[var(--grid-line-subtle)] pb-1.5">
                  <span>01. DATA SCIENCE &amp; ML</span>
                  <span className="text-[var(--text-muted)]">FULL-TIME</span>
                </li>
                <li className="flex justify-between border-b border-[var(--grid-line-subtle)] pb-1.5">
                  <span>02. DATA ANALYTICS &amp; BI</span>
                  <span className="text-[var(--text-muted)]">SQL / DAX</span>
                </li>
                <li className="flex justify-between border-b border-[var(--grid-line-subtle)] pb-1.5">
                  <span>03. APPLIED GENAI / RAG</span>
                  <span className="text-[var(--text-muted)]">FASTAPI</span>
                </li>
                <li className="flex justify-between">
                  <span>04. GRAPH &amp; VISION DL</span>
                  <span className="text-[var(--text-muted)]">PYTORCH</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BentoAISection;