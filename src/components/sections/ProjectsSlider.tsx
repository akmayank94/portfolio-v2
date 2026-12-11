"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Play } from "lucide-react";
import { ProjectModal, type ProjectItem } from "./ProjectModal";

const PROJECTS: ProjectItem[] = [
  {
    id: "staysense-ai",
    index: "01",
    title: "StaySense AI",
    subtitle: "Airbnb Market Intelligence & Pricing Copilot",
    period: "NOV 2026 – DEC 2026",
    category: "DATA WAREHOUSE / ML / GENAI",
    video: "/videos/staysense.mp4",
    liveUrl: "https://mynkey-staysense-airbnb-intelligence.hf.space",
    githubUrl: "https://github.com/akmayank94/airbnb-market-intelligence",
    summary:
      "End-to-end PostgreSQL data warehouse, leak-free LightGBM pricing model with SHAP explanations, 3-page Power BI suite, and FastAPI Text-to-SQL + RAG AI Analyst.",
    metrics: [
      { label: "ERROR DROP", value: "-40.3%" },
      { label: "REVIEWS", value: "2.11M" },
      { label: "AI EVALS", value: "20/20" },
    ],
    highlights: [
      "Built a Python + PostgreSQL pipeline for 31.8K listings and 2.11M reviews across 4 US cities (USD), verified with 18 automated tests and a 3-page Power BI dashboard.",
      "Trained a leak-free LightGBM pricing model using host-level splits, cutting nightly price error by 40.3% ($152 to $91) with SHAP feature drivers.",
      "Shipped a FastAPI web app to query the database in plain English (read-only SQL) or search 40K guest reviews with citations.",
      "Scored 20/20 on automated safety, SQL guardrails, and accuracy evaluations.",
    ],
    stack: ["Python", "PostgreSQL", "LightGBM", "SHAP", "FastAPI", "FAISS / RAG", "Power BI (DAX)"],
  },
  {
    id: "flowgraph-nids",
    index: "02",
    title: "Flowgraph NIDS",
    subtitle: "Graph Neural Network Intrusion Detection",
    period: "OCT 2026 – PRESENT",
    category: "GRAPH ML / CYBERSECURITY",
    video: "/videos/flowgraph.mp4",
    liveUrl: "https://flowgraph-nids.vercel.app",
    githubUrl: "https://github.com/akmayank94/flowgraph-nids",
    summary:
      "Real-time network attack detector built with Graph Neural Networks trained on 47.5M records across 3 public datasets using strict time-based splits.",
    metrics: [
      { label: "DATA SCALE", value: "47.5M" },
      { label: "CPU SPEED", value: "20K+/s" },
      { label: "PR-AUC", value: "0.983" },
    ],
    highlights: [
      "Outperformed a tuned LightGBM baseline on CSE-CIC-IDS2018 at a 1% false-alarm rate (PR-AUC 0.970 to 0.983), catching 96.4% of attacks with 3–5 false host alerts/day.",
      "Each alert generates an explainable evidence card naming the attack type (97.8% accuracy vs. 53% by guessing).",
      "Adapts to new attack classes from just 10–100 labelled examples while running at 20,000+ flows/sec on CPU.",
      "Used strict time-based splits to prevent future leakage and uncovered a single-feature shortcut flaw in a benchmark dataset.",
    ],
    stack: ["PyTorch", "Graph Neural Networks", "Python", "LightGBM", "Next.js", "Vercel"],
  },
  {
    id: "deepguard",
    index: "03",
    title: "DeepGuard",
    subtitle: "5-Branch Multi-Signal Deepfake Video Detector",
    period: "APR 2025 – APR 2026",
    category: "COMPUTER VISION / DEEP LEARNING",
    video: "/videos/deepguard.mp4",
    liveUrl: "https://mynkey-deepguard.hf.space/",
    githubUrl: "https://github.com/akmayank94/deepguard",
    summary:
      "Five-branch video forensics detector fusing image flaws, skin texture, camera sensor noise, and facial pulse signals under strict video-level evaluation splits.",
    metrics: [
      { label: "FF++ AUC", value: "0.916" },
      { label: "CELEB-DF", value: "0.727" },
      { label: "BRANCHES", value: "5-SIG" },
    ],
    highlights: [
      "Combines 5 complementary branches checking video frames for image artifacts, skin texture, camera noise, and physiological facial pulse.",
      "Enforced strict video-level splits so no video appears in both training and testing.",
      "Scored 0.916 AUC on FaceForensics++ and 0.727 AUC on unseen cross-dataset Celeb-DF v2.",
      "Deployed as an interactive Streamlit web app on Hugging Face Spaces alongside an IEEE-format report.",
    ],
    stack: ["PyTorch", "OpenCV", "Computer Vision", "Streamlit", "Hugging Face Spaces", "Signal Processing"],
  },
];

export function ProjectsSlider() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % PROJECTS.length);
  };

  return (
    <section id="projects" className="w-full px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
        <span className="swiss-cross -top-[6px] -left-[6px]" />
        <span className="swiss-cross -top-[6px] -right-[6px]" />
        <span className="swiss-cross -bottom-[6px] -left-[6px]" />
        <span className="swiss-cross -bottom-[6px] -right-[6px]" />

        {/* Section Header Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--grid-line)]">
          <div className="md:col-span-8 px-4 sm:px-7 py-5 sm:py-6 md:border-r border-[var(--grid-line)]">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent)] mb-1.5">
              [02 // SELECTED WORK]
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-[var(--text-primary)]">
              SHIPPED SYSTEMS &amp; LIVE DEMOS
            </h2>
          </div>

          <div className="md:col-span-4 px-4 sm:px-7 py-4 sm:py-6 flex flex-col justify-between border-t md:border-t-0 border-[var(--grid-line)] font-mono-tech text-xs text-[var(--text-secondary)]">
            <p className="leading-relaxed">
              Every project below is deployed live with real benchmarks and open GitHub code. Click any card to inspect the full case study.
            </p>
            <div className="text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mt-3">
              INDEX: 01 — 03 // AUTO-LOOP PREVIEWS
            </div>
          </div>
        </div>

        {/* 3-Column Swiss Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--grid-line)]">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => setSelectedIndex(idx)}
              className="group flex flex-col justify-between bg-[var(--bg-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
            >
              <div>
                <div className="px-4 sm:px-5 py-3 border-b border-[var(--grid-line-subtle)] flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase">
                  <span className="text-[var(--accent)] font-semibold">
                    [{project.index}] {project.category}
                  </span>
                  <span className="text-[var(--text-muted)]">{project.period}</span>
                </div>

                {/* Framed Video Monitor Viewport */}
                <div className="p-3.5 sm:p-4 bg-[var(--bg-surface)] border-b border-[var(--grid-line)]">
                  <div className="relative aspect-video w-full bg-black overflow-hidden border border-[var(--grid-line)] group-hover:border-[var(--accent)] transition-colors duration-300">
                    <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <span className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <span className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity z-10" />

                    <video
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                    />

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between px-3 py-1.5 bg-black/80 backdrop-blur-xs border border-white/15">
                      <span className="font-mono-tech text-[11px] tracking-[0.08em] uppercase text-[#f4f4f0] font-medium">
                        {project.title}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase text-[var(--accent)]">
                        <Play className="w-3 h-3 fill-current" />
                        CASE STUDY
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div>
                    <h3 className="font-display uppercase text-3xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono-tech text-[11px] tracking-[0.08em] uppercase text-[var(--text-muted)] mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-3 border border-[var(--grid-line)] divide-x divide-[var(--grid-line)]">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-2.5">
                        <div className="font-mono-tech text-[9px] tracking-[0.1em] uppercase text-[var(--text-muted)]">
                          {m.label}
                        </div>
                        <div className="font-display text-xl text-[var(--text-primary)] mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar: Breakdown + GitHub + Live */}
              <div className="px-4 sm:px-5 py-3.5 border-t border-[var(--grid-line-subtle)] flex items-center justify-between gap-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                  CASE STUDY →
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    CODE
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    LIVE
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedIndex !== null ? PROJECTS[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}

export default ProjectsSlider;