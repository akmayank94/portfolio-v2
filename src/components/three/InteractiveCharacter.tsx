"use client";

import { useEffect, useRef, useState } from "react";

export function InteractiveCharacter() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  // Smooth mouse tracking
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;

      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
      setLook({ x: dx, y: dy });
    };


    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Natural automatic blink every ~4.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 140);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Percentage shift so eyes track identically on mobile, tablet, and desktop
  const shiftX = look.x * 1.15;
  const shiftY = look.y * 0.7;

  return (
    <div
      ref={cardRef}
      className="relative aspect-square rounded-2xl overflow-hidden border select-none"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "#09090b",
        perspective: "800px",
      }}
    >
      {/* Subtle 3D head-tilt wrapper */}
      <div
        className="relative w-full h-full transition-transform duration-150 ease-out"
        style={{
          transform: `rotateY(${look.x * 8}deg) rotateX(${-look.y * 6}deg) scale(1.04)`,
        }}
      >
        {/* LAYER 1 (BACK): Warm shaded sclera behind both eye sockets */}
        <div
          className="absolute"
          style={{
            left: "36%",
            top: "28%",
            width: "28%",
            height: "8%",
            background:
              "linear-gradient(180deg, #9f8474 0%, #dfd0c5 38%, #e8dcd3 75%, #c7b2a5 100%)",
          }}
        />

        {/* LAYER 2 (MIDDLE — MOVING): Real brown irises + pupils + catchlights */}
        {[
          { left: 42.2, top: 31.15 }, // Left eye center
          { left: 57.3, top: 32.25 }, // Right eye center
        ].map((eye, idx) => (
          <div
            key={idx}
            className="absolute rounded-full transition-transform duration-75 ease-out"
            style={{
              left: `${eye.left + shiftX}%`,
              top: `${eye.top + shiftY}%`,
              width: "3.2%",
              height: "3.2%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle at 50% 50%, #0b0807 0%, #0b0807 40%, #572d13 44%, #3c1e0c 78%, #1c0f08 100%)",
              boxShadow: "0 0 2px rgba(0,0,0,0.65)",
            }}
          >
            {/* Tiny crisp specular light reflection */}
            <span
              className="absolute rounded-full bg-amber-50/95"
              style={{
                width: "28%",
                height: "28%",
                left: "24%",
                top: "20%",
              }}
            />
          </div>
        ))}

        {/* LAYER 2.5: Soft eyelid blink curtain behind the cutout */}
        <div
          className="absolute transition-all duration-100 ease-in-out"
          style={{
            left: "36%",
            top: "28%",
            width: "28%",
            height: blinking ? "8%" : "0%",
            backgroundColor: "#b87c54",
          }}
        />

        {/* LAYER 3 (TOP): Your 3D face with transparent eye-socket cutouts */}
        <img
          src="/images/mayank-3d-cutout.png"
          alt="Mayank 3D Avatar"
          className="relative z-10 w-full h-full object-cover pointer-events-none"
        />

        {/* Subtle dynamic warm gold rim sheen */}
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-30"
          style={{
            background: `radial-gradient(circle at ${50 + look.x * 30}% ${30 + look.y * 25}%, rgba(245,196,81,0.32), transparent 60%)`,
          }}
        />
      </div>

      {/* Bottom Mini Pill */}
      <div className="absolute z-30 bottom-2.5 left-2.5 right-2.5 flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-black/65 backdrop-blur-md border border-white/10">
        <span className="font-mono-hud text-[10px] uppercase tracking-widest text-white">Mayank</span>
        <span className="inline-flex items-center gap-1 font-mono-hud text-[9px] uppercase text-amber-300">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Online
        </span>
      </div>
    </div>
  );
}