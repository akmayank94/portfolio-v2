"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SKILLS } from "@/data/skills";

const SpiralCanvas = dynamic(
  () => import("@/components/three/SpiralCanvas").then((m) => m.SpiralCanvas),
  { ssr: false }
);

export function SkillsVortex() {
  const [active, setActive] = useState(0);
  const total = SKILLS.length;
  const current = SKILLS[active];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section id="skills" className="w-full px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
        <span className="swiss-cross -top-[6px] -left-[6px]" />
        <span className="swiss-cross -top-[6px] -right-[6px]" />
        <span className="swiss-cross -bottom-[6px] -left-[6px]" />
        <span className="swiss-cross -bottom-[6px] -right-[6px]" />

        {/* Section Header Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--grid-line)]">
          <div className="md:col-span-8 px-4 sm:px-7 py-5 sm:py-6 md:border-r border-[var(--grid-line)]">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent)] mb-1.5">
              [03 // TECHNICAL CAPABILITIES]
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-[var(--text-primary)]">
              STACK &amp; SYSTEMS
            </h2>
          </div>

          <div className="md:col-span-4 px-4 sm:px-7 py-4 sm:py-6 flex flex-col justify-between border-t md:border-t-0 border-[var(--grid-line)] font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
            <div>INDEX // 01 — 0{total} CAPABILITIES</div>
            <div className="text-[var(--text-secondary)] mt-2">
              HOVER OR SELECT ANY ROW TO INSPECT IN 3D
            </div>
          </div>
        </div>

        {/* 2-Column Architectural Split (lg:items-start prevents height-shift oscillation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start">
          {/* Left 6 Cols: Numbered Interactive Skill Index */}
          <div className="lg:col-span-6 lg:border-r border-[var(--grid-line)] divide-y divide-[var(--grid-line-subtle)]">
            {SKILLS.map((skill, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className={`w-full px-4 sm:px-7 py-3.5 sm:py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--bg-surface)]"
                      : "bg-[var(--bg-primary)] hover:bg-[var(--bg-surface)]/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 shrink-0 transition-opacity ${
                        isActive ? "bg-[var(--accent)] opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      className={`font-mono-tech text-xs tracking-[0.12em] shrink-0 ${
                        isActive ? "text-[var(--accent)] font-semibold" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {skill.index}
                    </span>
                    <span
                      className={`font-display uppercase text-2xl sm:text-[28px] leading-none tracking-[0.02em] truncate transition-colors ${
                        isActive ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {skill.title}
                    </span>
                  </div>

                  <span
                    className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase shrink-0 ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)] hidden sm:inline"
                    }`}
                  >
                    {isActive ? `[ ACTIVE // ${skill.index} ] →` : `[ ${skill.tools.length} TOOLS ]`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 6 Cols: Framed 3D Interactive Stage + Fixed-Height Spec Readout */}
          <div className="lg:col-span-6 p-4 sm:p-6 bg-[var(--bg-surface)] border-t lg:border-t-0 border-[var(--grid-line)] flex flex-col justify-between gap-5">
            <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
              <span className="swiss-cross -top-[6px] -left-[6px]" />
              <span className="swiss-cross -top-[6px] -right-[6px]" />
              <span className="swiss-cross -bottom-[6px] -left-[6px]" />
              <span className="swiss-cross -bottom-[6px] -right-[6px]" />

              <div className="px-4 py-2.5 border-b border-[var(--grid-line)] flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase">
                <span className="text-[var(--text-primary)] truncate">
                  STAGE_VIEW // {current.index} : {current.title}
                </span>
                <span className="text-[var(--accent)] shrink-0 ml-2">
                  [ 3D_ACTIVE ]
                </span>
              </div>

              <div className="relative">
                <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[var(--accent)] z-10" />
                <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-[var(--accent)] z-10" />
                <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[var(--accent)] z-10" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[var(--accent)] z-10" />

                <SpiralCanvas skill={current} />
              </div>

              <div className="px-4 py-2 border-t border-[var(--grid-line)] flex items-center justify-between font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                <span>ENGINE: WEBGL // MOVE POINTER TO TILT</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous skill"
                    className="p-1 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next skill"
                    className="p-1 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Fixed-height Tool Chips container so switching skills never shifts layout */}
            <div className="space-y-4">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2">
                  // TOOLS &amp; FRAMEWORKS ({current.tools.length})
                </div>
                <div className="flex flex-wrap content-start gap-2 min-h-[82px]">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 border border-[var(--grid-line)] bg-[var(--bg-primary)] font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--grid-line-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-tech text-[11px] min-h-[36px]">
                <span className="text-[var(--text-muted)] uppercase tracking-[0.12em] shrink-0">
                  APPLIED IN //
                </span>
                <span className="text-[var(--text-primary)] truncate">
                  {current.usedIn.join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsVortex;