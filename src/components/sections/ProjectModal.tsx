"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from "lucide-react";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: string;
  video: string;
  liveUrl: string;
  githubUrl: string;
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  stack: string[];
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overscroll-contain"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto overscroll-contain bg-[var(--bg-primary)] border border-[var(--grid-line)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-[var(--bg-primary)] border-b border-[var(--grid-line)] font-mono-tech text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-3 text-[var(--text-secondary)]">
            <span className="text-[var(--accent)]">[{project.index}]</span>
            <span className="hidden sm:inline">{project.category}</span>
            <span className="text-[var(--text-muted)]">// {project.period}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              aria-label="Previous project"
              className="px-2.5 py-1 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PREV</span>
            </button>
            <button
              onClick={onNext}
              aria-label="Next project"
              className="px-2.5 py-1 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <span className="hidden sm:inline">NEXT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 border border-[var(--grid-line)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Video + Metrics + Live & GitHub Buttons */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[var(--grid-line)] flex flex-col justify-between bg-[var(--bg-surface)]">
            <div className="p-3 sm:p-4 bg-black border-b border-[var(--grid-line)]">
              <div className="relative aspect-video w-full overflow-hidden border border-[var(--grid-line-subtle)]">
                <video
                  key={project.video}
                  src={project.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-3 border border-[var(--grid-line)] divide-x divide-[var(--grid-line)]">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-3 bg-[var(--bg-primary)]">
                    <div className="font-mono-tech text-[9px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                      {m.label}
                    </div>
                    <div className="font-display text-2xl text-[var(--text-primary)] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[var(--accent)] bg-[var(--accent)] text-[#090909] font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[var(--accent-hover)] transition-colors"
                >
                  LIVE DEMO
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[var(--grid-line)] bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  GITHUB REPO
                </a>
              </div>
            </div>
          </div>

          {/* Right: Case Study Breakdown */}
          <div className="lg:col-span-6 p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <h3 className="font-display uppercase text-3xl sm:text-4xl leading-[0.95] text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--accent)] mt-1.5">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="space-y-2 pt-2 border-t border-[var(--grid-line-subtle)]">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
                  // ENGINEERING HIGHLIGHTS
                </div>
                <ul className="space-y-2 text-[13px] text-[var(--text-secondary)]">
                  {project.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono-tech text-[11px] text-[var(--accent)] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--grid-line-subtle)]">
              <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2">
                // STACK &amp; TOOLING
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 border border-[var(--grid-line)] bg-[var(--bg-surface)] font-mono-tech text-[11px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;