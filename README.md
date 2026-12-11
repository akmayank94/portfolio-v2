# Mayank — Interactive 3D Data Science & Applied AI Portfolio

An interactive, performance-optimized personal portfolio built with **Next.js 16**, **Three.js (React Three Fiber)**, **Tailwind CSS**, **Framer Motion**, and a **Gemini-powered AI Portfolio Copilot**.

> **Live Demo:** *(Add your Vercel URL here once deployed)*

---

## Key Features

- **VaultVerse-Inspired Hero & Scroll Parallax:** Matte Obsidian + Warm Gold / Electric Cyan theme with a live 3D glowing Node-Mesh graph, smooth scroll parallax, and a custom 3D smiling avatar with real eye-socket mouse tracking and natural blinking.
- **Featured Projects Video Slider & Split Case-Study Modal:** Auto-looped, muted demo videos behind a floating frosted-glass title pill, opening into a keyboard-navigable (`←` / `→` / `ESC`) split modal with key performance metrics and live links.
- **Scroll-Driven 3D Skills Spiral Vortex:** Interactive Three.js curved-card spiral showcasing 9 core technical areas with custom translucent 3D backdrops, vector emblems, and tool inspection popups.
- **AI Portfolio Copilot (RAG):** Ask natural-language questions about my projects, skills, or background—powered by a secure Next.js API route (`gemini-3.5-flash-lite`) that dynamically formats responses into Markdown tables, bullet lists, or concise summaries.
- **Studio UX Details:** Smooth scrolling (Lenis), Dark / Light mode toggle, desktop ambient cursor spotlight, `Ctrl + K` Command Palette, and mobile/tablet responsive layouts.

---

## Featured Projects

| Project | Domain | Key Highlights | Live Link |
| :--- | :--- | :--- | :--- |
| **Flowgraph NIDS** | Graph Neural Networks · Cybersecurity | 47.5M records, 20,000+ flows/s on CPU, 0.983 PR-AUC @ 1% FPR | [Live Demo](https://flowgraph-nids.vercel.app/) |
| **DeepGuard** | Computer Vision · Applied AI | 5-branch multi-signal deepfake detector, 0.916 AUC on FaceForensics++ | [Live Demo](https://mynkey-deepguard.hf.space/) |
| **StaySense AI** | Data Analytics · Power BI | 279K+ listings & 5.37M reviews across 10 cities, 32 DAX measures | [Live Demo](https://mynkey-staysense-airbnb-intelligence.hf.space/) |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React, TypeScript
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lenis Smooth Scroll, Lucide Icons
- **3D & Graphics:** Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`
- **AI Copilot:** Google GenAI SDK (`@google/genai`), `react-markdown`, `remark-gfm`
- **Deployment:** Vercel

---

## Run Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/akmayank94/portfolio.git](https://github.com/akmayank94/portfolio.git)
   cd portfolio