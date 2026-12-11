export const PROFILE = {
  name: "Mayank",
  role: "Data Scientist & Applied AI Engineer",
  location: "Delhi, India",
  email: "akmayank94@gmail.com",
  phone: "+91 9971875534",
  github: "https://github.com/akmayank94",
  linkedin: "https://www.linkedin.com/in/akmayank94/",
  resumePath: "/resume/Mayank_Resume.pdf",
  summary:
    "M.Sc. Computer Science student at the University of Delhi who builds machine learning and deep learning models and turns data into clear results. Experienced with datasets up to 47.5M records and three live deployed systems.",
  stats: [
    { label: "Max Dataset Scale", value: "47.5M" },
    { label: "Live Deployments", value: "3" },
    { label: "B.Sc. CGPA", value: "7.69" },
  ],
  education: [
    {
      school: "University of Delhi",
      degree: "M.Sc. Computer Science (One-Year Programme)",
      period: "Jul 2026 – Expected Jul 2027",
      detail: "Coursework: Prompt Engineering, Recommendation Systems, Operational Research",
    },
    {
      school: "Keshav Mahavidyalaya, University of Delhi",
      degree: "B.Sc. (Hons.) Computer Science with Research",
      period: "Aug 2022 – Jul 2026",
      detail: "CGPA: 7.69/10 (First Division) · ML, Deep Learning, NLP, AI, DBMS",
    },
  ],
  awards: [
    {
      title: "2nd Place – PAN India Web Scraping Challenge",
      org: "S.A. College of Arts and Science · 2025",
      detail: "Extracted structured data from a custom challenge site using Python & BeautifulSoup.",
    },
    {
      title: "Rank 1 – Smart India Hackathon 2024 (College Round)",
      org: "Keshav Mahavidyalaya, University of Delhi · Sep 2024",
      detail: "Led Team Dharohar Devs (5 members) to 1st place in the college round.",
    },
  ],
};

export const AI_KNOWLEDGE_CONTEXT = `
Name: Mayank
Location: Delhi, India
Email: akmayank94@gmail.com
GitHub: https://github.com/akmayank94
Target Roles: Full-time Data Scientist, Data Analyst, Applied AI / ML Engineer.

Summary:
M.Sc. Computer Science student at the University of Delhi (Jul 2026 – Jul 2027; coursework: Prompt Engineering, Recommendation Systems, Operational Research).
Graduated with B.Sc. (Hons.) Computer Science with Research from Keshav Mahavidyalaya, University of Delhi (Aug 2022 – Jul 2026, CGPA 7.69/10 First Division).

Projects:
1. Flowgraph NIDS (Oct 2026 – Present) | Live: https://flowgraph-nids.vercel.app/
- Graph neural network linking network traffic records to spot attacks, trained on 47.5M records across 3 public datasets.
- Runs at 20,000+ flows/sec on a CPU.
- Beat tuned LightGBM on CSE-CIC-IDS2018 at 1% false-alarm rate (PR-AUC 0.970–0.983), catching 96.4% of attacks with 3–5 false alerts/day.
- Explainable evidence cards (97.8% attack-type accuracy vs 53% guessing), adapts to new attacks from 10–100 labelled samples, uses strict time-based splits.

2. DeepGuard (Apr 2025 – Apr 2026) | Live: https://mynkey-deepguard.hf.space/
- 5-branch deepfake video detector inspecting image flaws, skin texture, camera noise, and facial pulse signals.
- Strict video-level splits: 0.916 AUC on FaceForensics++, 0.727 AUC on unseen Celeb-DF v2.
- Deployed Streamlit app on Hugging Face Spaces + IEEE-format report.

3. StaySense AI / Airbnb Listings Analysis Dashboard (Jun 2026 – Jul 2026) | Live: https://mynkey-staysense-airbnb-intelligence.hf.space/
- 3-page Power BI dashboard with 32 DAX measures analyzing 279K+ listings and 5.37M reviews across 10 cities.
- Found Paris, New York City, and Sydney account for ~48% of listings and reviews.

Awards:
- 2nd Place – PAN India Web Scraping Challenge (2025), Python & BeautifulSoup.
- Rank 1 – Smart India Hackathon 2024 College Round (Sep 2024), Team Dharohar Devs.

Technical Skills:
- Languages & DBs: Python, SQL (MySQL, PostgreSQL)
- Data & ML: NumPy, pandas, scikit-learn, LightGBM, PyTorch, Matplotlib, Seaborn, Feature Engineering
- Statistics & Evaluation: Hypothesis Testing, Confidence Intervals, Time-Based Splits, AUC, PR-AUC
- Analytics & BI: Power BI (DAX), Excel, EDA
- Tools & Deployment: Git/GitHub, Docker, Jupyter, Streamlit, Hugging Face Spaces, Vercel, Cloudflare
- AI-Assisted Work: Claude Code, Antigravity, Prompt Engineering
`;