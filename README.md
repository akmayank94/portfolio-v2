# MAYANK — Machine Learning & Data Systems (Portfolio v2)

[[https://img.shields.io/badge/LIVE_DEMO-PORTFOLIO_V2-FF6B00?style=for-the-badge]](https://portfolio-v2-eta-rosy-80.vercel.app/)
[[https://img.shields.io/badge/Next.js-16-090909?style=for-the-badge&logo=next.js]](https://nextjs.org/)
[[https://img.shields.io/badge/Three.js-WebGL-090909?style=for-the-badge&logo=three.dot.js]](https://threejs.org/)
[[https://img.shields.io/badge/Gemini_API-Copilot-090909?style=for-the-badge]](https://ai.google.dev/)

A Swiss Brutalist, architectural 3D portfolio built with **Next.js (App Router)**, **React Three Fiber (Three.js)**, **Tailwind CSS**, and a **Gemini-powered AI Copilot** grounded directly in my resume and project benchmarks.

> **Live Site (v2):** https://portfolio-v2-eta-rosy-80.vercel.app/  
> **v1 Archive:** https://mayank-portfolio-tau-ten.vercel.app/

---

## Design & Interactive Highlights

- **Swiss Architectural Grid:** Full-bleed hairline borders, `+` corner crosshairs, `Anton` display typography, `IBM Plex Mono` telemetry, and a single deliberate `#FF6B00` Burnt Signal Amber accent (with Dark & Light theme toggle).
- **WebGL 3D Node Wave:** Custom procedural Three.js geometric mesh responding smoothly to cursor movement.
- **Shipped Systems Showcase:** Framed auto-looping `.mp4` live project demos with a split case-study modal, benchmark strips, keyboard navigation (`← / → / Esc`), and direct Live Demo + GitHub links.
- **Interactive 3D Stack & Systems Inspector:** Two-column capability matrix (`01–09`) paired with a live WebGL 3D stage rendering high-DPI technical schematics for each skill domain.
- **Ask My AI Copilot:** Built-in Gemini assistant (`gemini-3.5-flash-lite`) with Markdown table and bullet rendering for instant recruiter Q&A.
- **Quick Command Menu (`Ctrl + K`):** Keyboard-first navigation palette to jump sections, open the resume PDF, or copy contact details in one click.

---

## Featured Projects

| # | Project | Highlights | Links |
| :- | :------ | :--------- | :---- |
| **01** | **StaySense AI** | Python + PostgreSQL warehouse (31.8K listings, 2.11M reviews), leak-free LightGBM pricing model (-40.3% error with SHAP), 3-page Power BI dashboard, and FastAPI Text-to-SQL + RAG Analyst (20/20 evals). | [Live Demo](https://mynkey-staysense-airbnb-intelligence.hf.space) · [GitHub](https://github.com/akmayank94/airbnb-market-intelligence) |
| **02** | **Flowgraph NIDS** | Graph Neural Network trained on 47.5M flow records; runs at 20,000+ flows/sec on CPU; beat tuned LightGBM at 1% FPR (0.983 PR-AUC) with explainable evidence cards (97.8% attack-type accuracy). | [Live Demo](https://flowgraph-nids.vercel.app) · [GitHub](https://github.com/akmayank94/flowgraph-nids) |
| **03** | **DeepGuard** | 5-branch multi-signal deepfake video detector (image flaws, skin texture, camera noise, facial pulse) evaluated with strict video-level splits (0.916 AUC on FF++, 0.727 AUC on unseen Celeb-DF v2). | [Live Demo](https://mynkey-deepguard.hf.space/) · [GitHub](https://github.com/akmayank94/deepguard) |

---

## Run Locally

```bash
git clone https://github.com/akmayank94/portfolio-v2.git
cd portfolio-v2
npm install
