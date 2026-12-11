"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SkillItem } from "@/data/skills";

function drawSwissDiagram(
  ctx: CanvasRenderingContext2D,
  id: string,
  textMain: string,
  textMuted: string,
  accent: string,
  lineSoft: string
) {
  ctx.save();
  ctx.translate(540, 330);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (id) {
    case "python-ds": {
      // Left: Crisp Python interlocking symbol
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 4;
      ctx.strokeRect(-260, -75, 110, 62);
      ctx.strokeStyle = accent;
      ctx.strokeRect(-215, -25, 110, 62);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(-236, -54, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = textMain;
      ctx.beginPath();
      ctx.arc(-130, 16, 6, 0, Math.PI * 2);
      ctx.fill();

      // Right: DataFrame table + distribution curve
      ctx.strokeStyle = lineSoft;
      ctx.lineWidth = 2;
      for (let r = 0; r <= 4; r++) {
        ctx.beginPath();
        ctx.moveTo(-40, -90 + r * 36);
        ctx.lineTo(280, -90 + r * 36);
        ctx.stroke();
      }
      for (let c = 0; c <= 4; c++) {
        ctx.beginPath();
        ctx.moveTo(-40 + c * 80, -90);
        ctx.lineTo(-40 + c * 80, 54);
        ctx.stroke();
      }
      // Highlighted DataFrame cell
      ctx.fillStyle = `${accent}44`;
      ctx.fillRect(40, -54, 80, 36);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(40, -54, 80, 36);

      // Bell curve beneath
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-40, 105);
      ctx.bezierCurveTo(40, 105, 80, 30, 120, 30);
      ctx.bezierCurveTo(160, 30, 200, 105, 280, 105);
      ctx.stroke();

      ctx.fillStyle = textMuted;
      ctx.font = "600 18px monospace";
      ctx.fillText("DF.SHAPE (47.5M, 78)", -40, -106);
      break;
    }

    case "machine-learning": {
      // Coordinate axes
      ctx.strokeStyle = textMuted;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-260, 95);
      ctx.lineTo(260, 95);
      ctx.moveTo(-260, 95);
      ctx.lineTo(-260, -105);
      ctx.stroke();

      // Decision boundary curve
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-240, 82);
      ctx.bezierCurveTo(-100, 68, -20, -60, 235, -88);
      ctx.stroke();

      // Class A dots (accent)
      [[-190, 48], [-125, 22], [-70, -18], [-10, -45], [75, -62], [160, -76]].forEach(
        ([px, py]) => {
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(px, py, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
      );

      // Class B dots (white outline)
      [[-140, 74], [-65, 58], [15, 38], [95, 22], [175, -10], [210, 45]].forEach(
        ([px, py]) => {
          ctx.strokeStyle = textMain;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.stroke();
        }
      );

      ctx.fillStyle = textMain;
      ctx.font = "700 20px monospace";
      ctx.fillText("PR-AUC: 0.983", 100, -102);
      break;
    }

    case "deep-learning": {
      // Classic Swiss Neural Network / GNN architecture
      const layers = [
        [[-220, -78], [-220, -26], [-220, 26], [-220, 78]],
        [[-70, -96], [-70, -32], [-70, 32], [-70, 96]],
        [[80, -64], [80, 0], [80, 64]],
        [[220, -32], [220, 32]],
      ];

      // Connections
      ctx.strokeStyle = lineSoft;
      ctx.lineWidth = 1.8;
      for (let l = 0; l < layers.length - 1; l++) {
        layers[l].forEach(([x1, y1]) => {
          layers[l + 1].forEach(([x2, y2]) => {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          });
        });
      }

      // Highlighted active signal path in Burnt Amber
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-220, -26);
      ctx.lineTo(-70, 32);
      ctx.lineTo(80, 0);
      ctx.lineTo(220, -32);
      ctx.stroke();

      // Nodes
      layers.forEach((layer, lIdx) => {
        layer.forEach(([nx, ny], nIdx) => {
          const isHot =
            (lIdx === 0 && nIdx === 1) ||
            (lIdx === 1 && nIdx === 2) ||
            (lIdx === 2 && nIdx === 1) ||
            (lIdx === 3 && nIdx === 0);
          ctx.fillStyle = isHot ? accent : "#0C0C0E";
          ctx.strokeStyle = isHot ? accent : textMain;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(nx, ny, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      });
      break;
    }

    case "genai-rag": {
      // RAG Pipeline Boxes: PROMPT -> EMBED -> RETRIEVE -> LLM
      const nodes = [
        { x: -290, label: "PROMPT", active: false },
        { x: -135, label: "EMBED", active: false },
        { x: 20, label: "VECTOR DB", active: true },
        { x: 185, label: "GEMINI LLM", active: false },
      ];

      nodes.forEach((n, idx) => {
        ctx.strokeStyle = n.active ? accent : textMain;
        ctx.lineWidth = n.active ? 4 : 2.5;
        ctx.strokeRect(n.x, -38, 125, 76);

        ctx.fillStyle = n.active ? accent : textMain;
        ctx.font = "700 18px monospace";
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x + 62, 6);

        if (idx < nodes.length - 1) {
          ctx.strokeStyle = textMuted;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(n.x + 125, 0);
          ctx.lineTo(nodes[idx + 1].x, 0);
          ctx.stroke();
        }
      });

      // 4-point AI spark above Vector DB
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(82, -110);
      ctx.quadraticCurveTo(86, -84, 112, -80);
      ctx.quadraticCurveTo(86, -76, 82, -50);
      ctx.quadraticCurveTo(78, -76, 52, -80);
      ctx.quadraticCurveTo(78, -84, 82, -110);
      ctx.fill();
      ctx.textAlign = "left";
      break;
    }

    case "sql-databases": {
      // Stacked Database Cylinder + Schema Query
      const cx = -130;
      [-65, -15, 35].forEach((cy, idx) => {
        ctx.strokeStyle = idx === 0 ? accent : textMain;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 24, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - 85, -65);
      ctx.lineTo(cx - 85, 35);
      ctx.moveTo(cx + 85, -65);
      ctx.lineTo(cx + 85, 35);
      ctx.stroke();

      // Right SQL snippet box
      ctx.strokeStyle = lineSoft;
      ctx.lineWidth = 2;
      ctx.strokeRect(10, -82, 275, 145);
      ctx.fillStyle = accent;
      ctx.font = "700 20px monospace";
      ctx.fillText("SELECT city, AVG(price)", 30, -40);
      ctx.fillStyle = textMain;
      ctx.font = "500 19px monospace";
      ctx.fillText("FROM listings_279k", 30, -4);
      ctx.fillText("GROUP BY city", 30, 32);
      break;
    }

    case "bi-analytics": {
      // Executive Dashboard Wireframe: KPI boxes + Bar Chart + Trendline
      ctx.strokeStyle = lineSoft;
      ctx.lineWidth = 2;
      ctx.strokeRect(-270, -105, 540, 200);

      // Top 3 KPI mini-cards
      [
        { x: -250, label: "LISTINGS", val: "279K+", hot: false },
        { x: -78, label: "REVIEWS", val: "5.37M", hot: false },
        { x: 94, label: "DAX KPI", val: "32", hot: true },
      ].forEach((k) => {
        ctx.strokeStyle = k.hot ? accent : lineSoft;
        ctx.lineWidth = 2;
        ctx.strokeRect(k.x, -88, 156, 56);
        ctx.fillStyle = textMuted;
        ctx.font = "600 13px monospace";
        ctx.fillText(k.label, k.x + 12, -66);
        ctx.fillStyle = k.hot ? accent : textMain;
        ctx.font = "700 22px monospace";
        ctx.fillText(k.val, k.x + 12, -42);
      });

      // Rising Bars
      const bars = [42, 68, 55, 86, 74, 102, 92];
      bars.forEach((h, i) => {
        const bx = -240 + i * 70;
        const isPeak = i === 5;
        ctx.fillStyle = isPeak ? accent : textMain;
        ctx.globalAlpha = isPeak ? 1 : 0.72;
        ctx.fillRect(bx, 78 - h, 42, h);
        ctx.globalAlpha = 1;
      });
      break;
    }

    case "deployment": {
      // Cloud Deployment Pipeline: CODE -> DOCKER/BUILD -> LIVE EDGE
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 3.5;
      // Cloud outline
      ctx.beginPath();
      ctx.arc(-45, -18, 42, Math.PI * 0.5, Math.PI * 1.5);
      ctx.arc(8, -50, 50, Math.PI, Math.PI * 1.9);
      ctx.arc(62, -18, 38, Math.PI * 1.5, Math.PI * 0.5);
      ctx.closePath();
      ctx.stroke();

      // Upload arrow in Burnt Amber
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(8, 52);
      ctx.lineTo(8, -22);
      ctx.moveTo(-14, 0);
      ctx.lineTo(8, -22);
      ctx.lineTo(30, 0);
      ctx.stroke();

      // Live nodes
      ctx.fillStyle = textMuted;
      ctx.font = "600 19px monospace";
      ctx.textAlign = "center";
      ctx.fillText("VERCEL EDGE  ·  HUGGING FACE SPACES  ·  99.9% LIVE", 0, 95);
      ctx.textAlign = "left";
      break;
    }

    case "dev-tools": {
      // Git Branching & Merge Graph
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-250, -35);
      ctx.lineTo(250, -35);
      ctx.stroke();

      // Feature branch curve
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-130, -35);
      ctx.bezierCurveTo(-80, -35, -70, 50, -10, 50);
      ctx.lineTo(95, 50);
      ctx.bezierCurveTo(145, 50, 155, -35, 200, -35);
      ctx.stroke();

      // Commit nodes
      [
        { x: -210, y: -35, hot: false },
        { x: -130, y: -35, hot: false },
        { x: -10, y: 50, hot: true },
        { x: 95, y: 50, hot: true },
        { x: 200, y: -35, hot: true },
      ].forEach((n) => {
        ctx.fillStyle = n.hot ? accent : "#0C0C0E";
        ctx.strokeStyle = n.hot ? accent : textMain;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = textMuted;
      ctx.font = "600 18px monospace";
      ctx.fillText("main", -250, -60);
      ctx.fillStyle = accent;
      ctx.fillText("feature/v2-swiss", -15, 86);
      break;
    }

    case "claude-code": {
      // AI Agent Terminal Window
      ctx.strokeStyle = textMain;
      ctx.lineWidth = 3;
      ctx.strokeRect(-265, -100, 530, 195);

      // Terminal header bar
      ctx.strokeStyle = lineSoft;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-265, -62);
      ctx.lineTo(265, -62);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.fillRect(-245, -86, 12, 12);
      ctx.fillStyle = textMuted;
      ctx.font = "600 16px monospace";
      ctx.fillText("AI_AGENT_TERMINAL // CLAUDE CODE", -220, -75);

      // Command lines
      ctx.fillStyle = accent;
      ctx.font = "700 22px monospace";
      ctx.fillText(">", -240, -18);
      ctx.fillStyle = textMain;
      ctx.fillText("claude build --portfolio-v2", -212, -18);

      ctx.fillStyle = textMuted;
      ctx.font = "500 19px monospace";
      ctx.fillText("✓ Architecture verified (0 errors)", -240, 22);
      ctx.fillText("✓ Prompt pipelines & agents active", -240, 58);

      // Blinking cursor block
      ctx.fillStyle = accent;
      ctx.fillRect(195, 41, 14, 22);
      break;
    }
  }

  ctx.restore();
}

function createSwissCardTexture(skill: SkillItem, isLight: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 720;
  const ctx = canvas.getContext("2d")!;

  const accent = isLight ? "#D94E00" : "#FF6B00";
  const bgBase = isLight ? "#F6F5F0" : "#0C0C0E";
  const textMain = isLight ? "#111111" : "#F4F4F0";
  const textMuted = isLight ? "#52525B" : "#A1A1AA";
  const gridColor = isLight ? "rgba(17,17,17,0.07)" : "rgba(255,255,255,0.06)";
  const lineSoft = isLight ? "rgba(17,17,17,0.22)" : "rgba(255,255,255,0.22)";

  const renderCard = (bgImage?: HTMLImageElement) => {
    // 1. Matte Swiss Base
    ctx.fillStyle = bgBase;
    ctx.fillRect(0, 0, 1080, 720);

    // 2. Subtle atmospheric hint of your custom skill artwork (kept very low so diagram pops)
    if (bgImage) {
      ctx.save();
      ctx.globalAlpha = isLight ? 0.08 : 0.14;
      ctx.drawImage(bgImage, 0, 0, 1080, 720);
      ctx.restore();
    }

    // 3. Precision Architectural Grid
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let x = 90; x < 1080; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 720);
      ctx.stroke();
    }
    for (let y = 90; y < 720; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1080, y);
      ctx.stroke();
    }

    // 4. Outer Hairline Border + Burnt Signal Amber Corner Brackets
    ctx.strokeStyle = lineSoft;
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 1044, 684);

    const b = 34;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(18, 18 + b);
    ctx.lineTo(18, 18);
    ctx.lineTo(18 + b, 18);
    ctx.moveTo(1062 - b, 18);
    ctx.lineTo(1062, 18);
    ctx.lineTo(1062, 18 + b);
    ctx.moveTo(18, 702 - b);
    ctx.lineTo(18, 702);
    ctx.lineTo(18 + b, 702);
    ctx.moveTo(1062 - b, 702);
    ctx.lineTo(1062, 702);
    ctx.lineTo(1062, 702 - b);
    ctx.stroke();

    // 5. Top Telemetry Header
    ctx.fillStyle = accent;
    ctx.fillRect(58, 56, 16, 16);

    ctx.fillStyle = textMain;
    ctx.font = "700 32px monospace";
    ctx.fillText(`${skill.index} // ${skill.title.toUpperCase()}`, 90, 75);

    ctx.fillStyle = textMuted;
    ctx.font = "500 20px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`SPEC_${skill.index} // INTERACTIVE`, 1020, 74);
    ctx.textAlign = "left";

    ctx.strokeStyle = lineSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(58, 110);
    ctx.lineTo(1022, 110);
    ctx.stroke();

    // 6. Center Easy-to-Understand Swiss Technical Diagram
    drawSwissDiagram(ctx, skill.id, textMain, textMuted, accent, lineSoft);

    // 7. Bottom Technical Readout
    ctx.strokeStyle = lineSoft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(58, 520);
    ctx.lineTo(1022, 520);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = "600 18px monospace";
    ctx.fillText("// CAPABILITY SPEC", 58, 560);

    ctx.fillStyle = textMain;
    ctx.font = "600 28px sans-serif";
    const tagline =
      skill.tagline.length > 62 ? skill.tagline.slice(0, 62) + "..." : skill.tagline;
    ctx.fillText(tagline, 58, 605);

    ctx.fillStyle = textMuted;
    ctx.font = "500 19px monospace";
    const appliedText = `APPLIED IN: ${skill.usedIn.join(" · ").toUpperCase()}`;
    ctx.fillText(
      appliedText.length > 72 ? appliedText.slice(0, 72) + "..." : appliedText,
      58,
      650
    );
  };

  renderCard();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  if (skill.image) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      renderCard(img);
      texture.needsUpdate = true;
    };
    img.src = skill.image;
  }

  return texture;
}

function PerspectiveBackdropGrid({ isLight }: { isLight: boolean }) {
  const linePositions = useMemo(() => {
    const pts: number[] = [];
    const size = 6.5;
    const step = 0.85;
    for (let x = -size; x <= size; x += step) {
      pts.push(x, -size, 0, x, size, 0);
    }
    for (let y = -size; y <= size; y += step) {
      pts.push(-size, y, 0, size, y, 0);
    }
    return new Float32Array(pts);
  }, []);

  return (
    <lineSegments position={[0, 0, -1.6]} rotation={[-0.12, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        color={isLight ? "#18181b" : "#ffffff"}
        transparent
        opacity={isLight ? 0.1 : 0.08}
      />
    </lineSegments>
  );
}

function FloatingSkillCard({
  skill,
  isLight,
  mouseRef,
}: {
  skill: SkillItem;
  isLight: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const swivelRef = useRef(0.24);

  const texture = useMemo(
    () => createSwissCardTexture(skill, isLight),
    [skill, isLight]
  );

  useEffect(() => {
    swivelRef.current = 0.24;
  }, [skill.id]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame(({ clock }, delta) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    swivelRef.current = THREE.MathUtils.lerp(
      swivelRef.current,
      0,
      Math.min(1, delta * 7.5)
    );

    // Straight front at page center (0, 0), subtle smooth tilt as mouse moves across page
    const targetRotY = mouseRef.current.x * 0.16 + swivelRef.current;
    const targetRotX = -mouseRef.current.y * 0.11;
    const targetY = Math.sin(t * 1.4) * 0.045;

    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 6)
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 6)
    );
    meshRef.current.position.y = targetY;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[4.05, 2.7]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function SpiralCanvas({ skill }: { skill: SkillItem }) {
  const [isLight, setIsLight] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Track mouse relative to the full page center so the card faces front at center
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onMouseLeave = () => {
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-[270px] sm:h-[330px] lg:h-[360px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.15], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerspectiveBackdropGrid isLight={isLight} />
        <FloatingSkillCard skill={skill} isLight={isLight} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}

export default SpiralCanvas;