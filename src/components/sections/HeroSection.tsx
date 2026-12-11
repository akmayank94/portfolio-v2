"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";

const HeroNodeMesh = dynamic(
  () => import("@/components/three/HeroNodeMesh"),
  { ssr: false }
);

export function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 5, y: nx * 5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const openCommandMenu = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <section className="w-full px-3 sm:px-6 lg:px-8 pb-4">
      <div className="h-2 border-x border-[var(--grid-line)]" />

      <div className="relative border border-[var(--grid-line)] bg-[var(--bg-primary)]">
        <span className="swiss-cross -top-[6px] -left-[6px]" />
        <span className="swiss-cross -top-[6px] -right-[6px]" />
        <span className="swiss-cross -bottom-[6px] -left-[6px]" />
        <span className="swiss-cross -bottom-[6px] -right-[6px]" />

        {/* Row 1: Meta Info Strip with clickable CTRL+K trigger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--grid-line)] font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
          <div className="relative lg:col-span-8 px-4 sm:px-6 py-2 flex items-center justify-between lg:border-r border-[var(--grid-line)]">
            <span>[PORTFOLIO // 2026]</span>
            <span>SYS // 001</span>
            <span className="hidden lg:block swiss-cross -bottom-[6px] -right-[6px]" />
          </div>
          <div className="lg:col-span-4 px-4 sm:px-6 py-2 flex items-center justify-between gap-3 border-t lg:border-t-0 border-[var(--grid-line)]">
            <button
              type="button"
              onClick={openCommandMenu}
              className="px-2 py-0.5 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              title="Open Quick Command Menu (Ctrl + K)"
            >
              CTRL + K // MENU
            </button>
            <span className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="w-1.5 h-1.5 bg-[var(--accent)] inline-block" />
              STATUS: LIVE
            </span>
          </div>
        </div>

        {/* Row 2: Massive Condensed Headline + B&W Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--grid-line)]">
          <div className="relative lg:col-span-8 px-4 sm:px-7 lg:px-9 py-6 sm:py-7 lg:py-8 flex flex-col justify-center lg:border-r border-[var(--grid-line)]">
            <div
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-3.5 h-3.5 bg-[var(--accent)]"
              aria-hidden="true"
            />

            <h1 className="font-display uppercase text-[var(--text-primary)] text-[clamp(2.9rem,11vw,4.5rem)] sm:text-[clamp(3.6rem,8vw,5.4rem)] lg:text-[clamp(4.6rem,7.2vw,7.4rem)] leading-[0.9] tracking-[0.01em] select-none pr-6">
              <span className="block">MAYANK</span>
              <span className="block sm:whitespace-nowrap">MACHINE LEARNING</span>
              <span className="block sm:whitespace-nowrap">&amp; DATA SYSTEMS</span>
            </h1>

            <span className="hidden lg:block swiss-cross -bottom-[6px] -right-[6px]" />
          </div>

          <div
            className="relative lg:col-span-4 border-t lg:border-t-0 border-[var(--grid-line)] bg-[var(--bg-surface)] overflow-hidden flex items-center justify-center min-h-[280px] sm:min-h-[340px] lg:min-h-[340px] xl:min-h-[380px]"
            onMouseMove={handlePhotoMove}
            onMouseLeave={resetTilt}
          >
            <div
              className="relative w-full h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[340px] xl:min-h-[380px] transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`,
              }}
            >
              <Image
                src="/images/mayank-real-smile.png"
                alt="Mayank — Machine Learning & Data Systems"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover object-top grayscale contrast-[1.14] brightness-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Thin horizontal architectural double-rail separator */}
        <div className="hidden lg:grid lg:grid-cols-12 h-2 border-b border-[var(--grid-line)]">
          <div className="lg:col-span-8 border-r border-[var(--grid-line)]" />
          <div className="lg:col-span-4" />
        </div>

        {/* Row 3: Tagline + Interactive Hairline Actions | Monochrome 3D Wave Mesh */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-8 px-4 sm:px-7 lg:px-9 py-5 sm:py-6 flex flex-col justify-between gap-5 lg:border-r border-[var(--grid-line)]">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <p className="font-mono-tech text-lg sm:text-xl lg:text-2xl leading-[1.35] text-[var(--text-primary)] tracking-[-0.01em]">
                Trained on 47.5M rows.
                <br />
                Shipped live.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--text-primary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#090909] transition-colors"
                >
                  VIEW WORK
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#ask-ai"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  ASK MY AI
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pt-3 border-t border-[var(--grid-line-subtle)] font-mono-tech text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
              <div className="space-y-0.5">
                <div>[01 // GRAPH NEURAL NETS &amp; COMPUTER VISION]</div>
                <div>[DEEP LEARNING / POWER BI / APPLIED AI]</div>
              </div>
              <div className="sm:text-right space-y-0.5">
                <div>THROUGHPUT: 20,000+ FLOWS/S</div>
                <div>3 LIVE DEPLOYED APPS</div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-4 border-t lg:border-t-0 border-[var(--grid-line)] bg-[var(--bg-primary)] overflow-hidden min-h-[160px] sm:min-h-[180px] flex items-center justify-center">
            <HeroNodeMesh />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;