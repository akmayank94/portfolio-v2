export interface SkillItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  color: string;
  image: string;
  tools: string[];
  usedIn: string[];
}

export const SKILLS: SkillItem[] = [
  {
    id: "python-ds",
    index: "01",
    title: "Python & Core DS",
    tagline: "High-throughput data cleaning, feature engineering, and statistical analysis.",
    color: "#FF6B00",
    image: "/images/skills/python-ds.png",
    tools: ["Python", "pandas", "NumPy", "Feature Engineering", "Hypothesis Testing", "Confidence Intervals"],
    usedIn: ["StaySense AI", "Flowgraph NIDS", "DeepGuard"],
  },
  {
    id: "machine-learning",
    index: "02",
    title: "Machine Learning",
    tagline: "Leak-free tabular modeling, SHAP explainability, and rigorous time/group validation.",
    color: "#FF6B00",
    image: "/images/skills/machine-learning.png",
    tools: ["scikit-learn", "LightGBM", "SHAP", "Time-Based Splits", "Group Splits", "AUC / PR-AUC"],
    usedIn: ["StaySense AI (-40.3% MAE)", "Flowgraph NIDS"],
  },
  {
    id: "deep-learning",
    index: "03",
    title: "Deep Learning",
    tagline: "Graph Neural Networks for cyber detection and multi-branch video forensics.",
    color: "#FF6B00",
    image: "/images/skills/deep-learning.png",
    tools: ["PyTorch", "Graph Neural Networks", "Computer Vision", "OpenCV", "Few-Shot Adaptation"],
    usedIn: ["Flowgraph NIDS (0.983 PR-AUC)", "DeepGuard (0.916 AUC)"],
  },
  {
    id: "genai-rag",
    index: "04",
    title: "GenAI & AI Engineering",
    tagline: "Production RAG with FAISS, read-only Text-to-SQL, and automated LLM safety evals.",
    color: "#FF6B00",
    image: "/images/skills/genai-rag.png",
    tools: ["RAG", "FAISS", "Text-to-SQL", "LLM Evals (20/20)", "Prompt Engineering", "Gemini API"],
    usedIn: ["StaySense AI Analyst", "Portfolio AI Copilot"],
  },
  {
    id: "sql-databases",
    index: "05",
    title: "SQL & Databases",
    tagline: "Analytical data warehousing, Star Schema modeling, and high-speed SQL querying.",
    color: "#FF6B00",
    image: "/images/skills/sql-databases.png",
    tools: ["PostgreSQL", "MySQL", "DuckDB", "Star Schema Modeling", "Read-Only SQL Guardrails"],
    usedIn: ["StaySense AI (31.8K listings / 2.11M reviews)"],
  },
  {
    id: "bi-analytics",
    index: "06",
    title: "Power BI & Analytics",
    tagline: "Executive dashboards, custom DAX modeling, EDA, and statistical visualization.",
    color: "#FF6B00",
    image: "/images/skills/bi-analytics.png",
    tools: ["Power BI (DAX)", "EDA", "Excel", "Matplotlib", "Seaborn"],
    usedIn: ["StaySense AI 3-Page Power BI Dashboard"],
  },
  {
    id: "deployment",
    index: "07",
    title: "Deployment & Cloud",
    tagline: "Shipping full-stack ML/AI apps with FastAPI, Docker, Vercel, and Hugging Face Spaces.",
    color: "#FF6B00",
    image: "/images/skills/deployment.png",
    tools: ["FastAPI", "Docker", "Vercel", "Hugging Face Spaces", "Streamlit", "Cloudflare"],
    usedIn: ["StaySense AI", "Flowgraph NIDS", "DeepGuard"],
  },
  {
    id: "dev-tools",
    index: "08",
    title: "Git, Testing & DevOps",
    tagline: "Automated pytest data pipelines, clean version control, and reproducible engineering.",
    color: "#FF6B00",
    image: "/images/skills/dev-tools.png",
    tools: ["Git & GitHub", "pytest (18+ checks)", "CI Workflows", "Next.js / TypeScript"],
    usedIn: ["StaySense AI Pipeline", "Portfolio v2"],
  },
  {
    id: "claude-code",
    index: "09",
    title: "Claude Code & AI Dev",
    tagline: "Agentic coding workflows, rapid prototyping, and AI-assisted systems engineering.",
    color: "#FF6B00",
    image: "/images/skills/claude-code.png",
    tools: ["Claude Code", "Prompt Engineering", "AI Workflows", "Rapid Shipping"],
    usedIn: ["Full-Stack AI Prototyping", "Portfolio Systems"],
  },
];