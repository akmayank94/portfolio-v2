"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, ExternalLink, FileText, Mail } from "lucide-react";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("akmayank94@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8">
      <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
        <span className="swiss-cross -top-[6px] -left-[6px]" />
        <span className="swiss-cross -top-[6px] -right-[6px]" />
        <span className="swiss-cross -bottom-[6px] -left-[6px]" />
        <span className="swiss-cross -bottom-[6px] -right-[6px]" />

        {/* Big CTA Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--grid-line)]">
          <div className="lg:col-span-8 px-4 sm:px-8 py-8 sm:py-10 lg:border-r border-[var(--grid-line)]">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent)] mb-2">
              [05 // OPEN FOR DATA SCIENCE, ANALYTICS &amp; AI ROLES]
            </div>
            <h2 className="font-display uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-[var(--text-primary)]">
              LET&apos;S BUILD REAL SYSTEMS.
            </h2>
          </div>

          <div className="lg:col-span-4 px-4 sm:px-8 py-6 sm:py-10 flex flex-col justify-between gap-5 border-t lg:border-t-0 border-[var(--grid-line)] bg-[var(--bg-surface)]">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Looking for a Data Scientist or Applied AI Engineer who ships working models, dashboards, and web apps? Reach out directly.
            </p>

            <div className="flex flex-wrap gap-2.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
              <a
                href="mailto:akmayank94@gmail.com"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[var(--accent)] text-[#090909] font-semibold hover:bg-[var(--accent-hover)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                EMAIL ME
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[var(--grid-line)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "COPIED" : "COPY EMAIL"}
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column Quick Links Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--grid-line)] font-mono-tech text-xs">
          <a
            href="mailto:akmayank94@gmail.com"
            className="px-5 py-4 flex items-center justify-between hover:bg-[var(--bg-surface)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5 truncate">
              <Mail className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              akmayank94@gmail.com
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          <a
            href="https://github.com/akmayank94"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-4 flex items-center justify-between hover:bg-[var(--bg-surface)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[var(--text-muted)]" />
              GITHUB / AKMAYANK94
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="https://www.linkedin.com/in/akmayank94/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-4 flex items-center justify-between hover:bg-[var(--bg-surface)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5">
              <ExternalLink className="w-4 h-4 text-[var(--text-muted)]" />
              LINKEDIN / AKMAYANK94
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="/resume/Mayank_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-4 flex items-center justify-between hover:bg-[var(--bg-surface)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[var(--text-muted)]" />
              RESUME PDF
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="px-5 py-3 border-t border-[var(--grid-line)] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
          <span>© 2026 MAYANK // DELHI, INDIA</span>
          <span>SWISS GRID EDITION · NEXT.JS + THREE.JS + GEMINI</span>
        </div>
      </div>
    </footer>
  );
}

export default ContactFooter;