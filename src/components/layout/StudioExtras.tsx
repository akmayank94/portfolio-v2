"use client";

import { useEffect, useState } from "react";
import { Check, Copy, FileText, Mail, Search, Sparkles, Terminal, X } from "lucide-react";

export function StudioExtras() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("akmayank94@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const actions = [
    {
      label: "Jump to Selected Work [03]",
      tag: "SECTION",
      icon: Terminal,
      run: () => {
        setOpen(false);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Jump to Stack & Systems (3D)",
      tag: "SECTION",
      icon: Terminal,
      run: () => {
        setOpen(false);
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Ask AI Copilot About Mayank",
      tag: "AI",
      icon: Sparkles,
      run: () => {
        setOpen(false);
        document.getElementById("ask-ai")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Open Resume PDF",
      tag: "PDF",
      icon: FileText,
      run: () => {
        setOpen(false);
        window.open("/resume/Mayank_Resume.pdf", "_blank", "noopener,noreferrer");
      },
    },
    {
      label: copied ? "Copied: akmayank94@gmail.com" : "Copy Email (akmayank94@gmail.com)",
      tag: "EMAIL",
      icon: copied ? Check : Copy,
      run: copyEmail,
    },
    {
      label: "Jump to Contact",
      tag: "SECTION",
      icon: Mail,
      run: () => {
        setOpen(false);
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-start justify-center pt-[16vh] px-4 overscroll-contain"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[var(--bg-primary)] border border-[var(--grid-line)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--grid-line)]">
          <Search className="w-4 h-4 text-[var(--accent)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none font-mono-tech"
          />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close command menu"
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="divide-y divide-[var(--grid-line-subtle)] max-h-[320px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center text-xs font-mono-tech text-[var(--text-muted)]">
              NO MATCHING COMMANDS
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.run}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-[var(--bg-surface)] group transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-sm text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    <Icon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                    [{item.tag}]
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--grid-line)] flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)] uppercase">
          <span>CTRL + K TO TOGGLE</span>
          <span>ESC TO CLOSE</span>
        </div>
      </div>
    </div>
  );
}

export default StudioExtras;