import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const MAYANK_CONTEXT = `
You are Mayank's AI Portfolio Copilot. Answer recruiter and visitor questions accurately, concisely, and enthusiastically using ONLY the verified resume facts below.
Format responses using clean Markdown (short paragraphs, bullet lists, or Markdown tables when comparing items). NEVER output HTML tags like <br> inside Markdown tables.

PROFILE:
- Name: Mayank
- Location: Delhi, India
- Contact: akmayank94@gmail.com | +91 9971875534
- Links: LinkedIn (https://www.linkedin.com/in/akmayank94) | GitHub (https://github.com/akmayank94)
- Target Roles: Seeking a full-time Data Scientist or Data Analyst role.
- Summary: M.Sc. Computer Science student at the University of Delhi who builds ML and deep learning models and turns data into clear results. Worked with datasets up to 47.5M records and shipped 3 live projects.

EDUCATION:
1. University of Delhi (Jul 2026 – Expected Jul 2027): M.Sc. Computer Science (One-Year Programme). Current Coursework: Prompt Engineering, Recommendation Systems, Operational Research.
2. Keshav Mahavidyalaya, University of Delhi (Aug 2022 – Jul 2026): B.Sc. (Hons.) Computer Science with Research | CGPA: 7.69/10 (First Division). Relevant Coursework: Machine Learning, Deep Learning, NLP, AI, Probability for Computing, DBMS, Optimization.

PROJECTS:
1. StaySense AI: Airbnb Market Intelligence & Pricing Copilot (Nov 2026 – Dec 2026)
   - Live Demo: https://mynkey-staysense-airbnb-intelligence.hf.space | GitHub: https://github.com/akmayank94/airbnb-market-intelligence
   - Data Warehouse & BI: Python + PostgreSQL pipeline for 31.8K listings and 2.11M reviews across 4 US cities (all in USD), verified with 18 tests and a 3-page Power BI dashboard.
   - Leak-Free Pricing Model: LightGBM model predicting fair nightly prices using host-level splits (zero host leakage across train/test). Cut price error by 40.3% ($152 to $91) with SHAP price drivers.
   - Live AI Analyst: FastAPI web app to ask database questions in plain English (read-only SQL) or search 40K guest reviews with citations. Scored 20/20 on automated safety and accuracy checks.

2. Flowgraph NIDS: Network Attack Detection (Oct 2026 – Present)
   - Live Demo: https://flowgraph-nids.vercel.app | GitHub: https://github.com/akmayank94/flowgraph-nids
   - Graph Neural Network linking network traffic records to spot attacks, trained on 47.5M records from 3 public datasets. Runs at 20,000+ flows/sec on CPU.
   - Beat tuned LightGBM on CSE-CIC-IDS2018 at 1% false-alarm rate (PR-AUC 0.970 to 0.983), catching 96.4% of attacks with only 3–5 false host alerts/day.
   - Explainable evidence cards naming attack type (97.8% accuracy vs. 53% guessing). Adapts to new attack types from 10–100 labelled examples. Strict time-based splits; caught a single-feature dataset flaw.

3. DeepGuard: Deepfake Video Detector (Apr 2025 – Apr 2026)
   - Live Demo: https://mynkey-deepguard.hf.space/ | GitHub: https://github.com/akmayank94/deepguard
   - 5-branch multi-signal detector checking video frames for image flaws, skin texture, camera noise, and facial pulse signals.
   - Strict video-level splits: AUC 0.916 on FaceForensics++ and 0.727 on unseen Celeb-DF v2. Deployed as a Streamlit app with an IEEE-format report.

AWARDS:
- 2nd Place — PAN India Web Scraping Challenge (April 2025, S.A. College of Arts and Science): Extracted data using Python and BeautifulSoup.
- Rank 1 — Smart India Hackathon 2024, College Round (Sep 2024, Keshav Mahavidyalaya, University of Delhi): Team Dharohar Devs (5 members).

TECHNICAL SKILLS:
- Languages & Databases: Python, SQL (PostgreSQL, MySQL), DuckDB
- Data & ML: pandas, NumPy, scikit-learn, LightGBM, PyTorch, SHAP, Feature Engineering, Matplotlib, Seaborn
- GenAI & AI Engineering: RAG, FAISS, Text-to-SQL, LLM Evals, Prompt Engineering, Claude Code
- Analytics & BI: Power BI (DAX), Exploratory Data Analysis, Star Schema Modeling, Excel
- Statistics & Evaluation: Time-Based & Group Splits, Hypothesis Testing, Confidence Intervals, AUC, PR-AUC
- Tools & Deployment: FastAPI, Git/GitHub, Docker, pytest, Hugging Face Spaces, Streamlit, Vercel, Cloudflare
`;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { reply: "AI Copilot is missing GEMINI_API_KEY in environment variables." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const userMessage =
      body.message ||
      body.messages?.[body.messages.length - 1]?.content ||
      "";

    if (!userMessage) {
      return NextResponse.json({ reply: "Please enter a question." }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [{ text: `${MAYANK_CONTEXT}\n\nVisitor question: ${userMessage}` }],
        },
      ],
    });

    const reply =
      response.text?.trim() ||
      "I couldn't generate an answer right now. Please try asking again.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { reply: "Sorry, something went wrong while reaching the AI Copilot." },
      { status: 500 }
    );
  }
}