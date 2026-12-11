export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  video: string;
  accent: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "flowgraph-nids",
    index: "01",
    title: "Flowgraph NIDS",
    subtitle: "Graph-Based Network Attack Detection",
    category: "GRAPH NEURAL NETWORKS · CYBERSECURITY",
    period: "Oct 2026 – Present",
    summary:
      "A graph neural network that connects network traffic records to spot cyberattacks at 20,000+ flows per second on a CPU, outperforming a tuned LightGBM baseline.",
    highlights: [
      "Trained on 47.5M records across three public datasets using strict time-based splits.",
      "Achieved 0.970–0.983 PR-AUC on CSE-CIC-IDS2018 at a 1% false-alarm rate.",
      "Generates explainable evidence cards (97.8% attack-type accuracy) and adapts from 10–100 labelled samples.",
    ],
    metrics: [
      { label: "PR-AUC Score", value: "0.983" },
      { label: "CPU Throughput", value: "20K+ /s" },
    ],
    tech: ["PyTorch", "GNN", "LightGBM", "Python", "Vercel"],
    liveUrl: "https://flowgraph-nids.vercel.app/",
    githubUrl: "https://github.com/akmayank94",
    image: "/images/projects/flowgraph.webp",
    video: "/videos/flowgraph.mp4",
    accent: "#F5C451",
  },
  {
    id: "deepguard",
    index: "02",
    title: "DeepGuard",
    subtitle: "5-Branch Deepfake Video Detector",
    category: "COMPUTER VISION · APPLIED AI",
    period: "Apr 2025 – Apr 2026",
    summary:
      "A multi-signal deepfake detector with five specialized branches inspecting frame artifacts, skin texture, camera noise, and facial pulse signals.",
    highlights: [
      "Used strict video-level splits so no video ever leaked between training and testing.",
      "Scored 0.916 AUC on FaceForensics++ and 0.727 AUC on unseen Celeb-DF v2.",
      "Deployed as an interactive Streamlit app on Hugging Face Spaces with an IEEE-format report.",
    ],
    metrics: [
      { label: "FaceForensics++ AUC", value: "0.916" },
      { label: "Signal Branches", value: "5" },
    ],
    tech: ["PyTorch", "OpenCV", "Streamlit", "Hugging Face"],
    liveUrl: "https://mynkey-deepguard.hf.space/",
    githubUrl: "https://github.com/akmayank94",
    image: "/images/projects/deepguard.webp",
    video: "/videos/deepguard.mp4",
    accent: "#F59E0B",
  },
  {
    id: "staysense-airbnb",
    index: "03",
    title: "StaySense AI",
    subtitle: "Airbnb Market Intelligence & Analytics",
    category: "DATA ANALYTICS · POWER BI",
    period: "Jun 2026 – Jul 2026",
    summary:
      "An end-to-end global Airbnb intelligence platform and 3-page Power BI dashboard analyzing 279K+ listings and 5.37M reviews across 10 major cities.",
    highlights: [
      "Engineered 32 custom DAX measures to track pricing, occupancy signals, and review trends.",
      "Uncovered that Paris, New York City, and Sydney drive ~48% of all listings and reviews.",
      "Deployed live interactive intelligence portal on Hugging Face Spaces.",
    ],
    metrics: [
      { label: "Listings Analyzed", value: "279K+" },
      { label: "Reviews Processed", value: "5.37M" },
    ],
    tech: ["Power BI", "DAX", "SQL", "Python", "Hugging Face"],
    liveUrl: "https://mynkey-staysense-airbnb-intelligence.hf.space/",
    githubUrl: "https://github.com/akmayank94",
    image: "/images/projects/staysense.webp",
    video: "/videos/staysense.mp4",
    accent: "#FBBF24",
  },
];