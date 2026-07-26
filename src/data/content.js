// Single source of truth for all site copy. Every fact here traces back to
// either KirtiKolare.pdf (resume) or the actual GitHub repo/README/API data
// pulled for each project — nothing invented.

export const profile = {
  name: "Kirti Kolare",
  role: "Data Science & AI/ML Engineer",
  location: "Pune, Maharashtra",
  email: "kirtikolare15@gmail.com",
  linkedin: "https://linkedin.com/in/kirtikolare",
  github: "https://github.com/KirtiK07",
  resume: "/resume.pdf",
};

export const typewriterPhrases = [
  "LLM-powered applications",
  "vector search pipelines",
  "LangChain agents",
  "structured outputs from natural language",
];

export const about = {
  summary:
    "MSc Computer Science candidate with hands-on delivery experience across three internships, building LLM-powered applications, vector search pipelines, and full-stack tools end-to-end. Shipped production code in Python, FastAPI, and Django; applied prompt engineering and LangChain-based agent design to convert natural language into structured, executable outputs.",
  extra:
    "PG LinkedIn Learning Ambassador at Indira University, and selected to represent Indira University at Climate Corps Summer School 2026 (Korea University, Seoul) — a global cohort spanning 49 countries — where I authored and pitched an AI & Energy research proposal.",
  education: [
    {
      degree: "Master of Science in Computer Science",
      org: "School of Information Technology, Indira University",
      date: "Jul 2025 – Jul 2027",
    },
    {
      degree: "Bachelor of Science in Data Science — CGPA 8.9/10",
      org: "Symbiosis Skills & Professional University",
      date: "Aug 2022 – Aug 2025",
    },
  ],
};

export const skillGroups = [
  {
    id: "languages",
    label: "Languages & Frameworks",
    skills: ["Python", "Java", "SQL", "JavaScript", "C++", "FastAPI", "Flask", "Django", "Streamlit"],
  },
  {
    id: "ai-ml",
    label: "AI/ML & NLP",
    skills: ["LLM APIs", "LangChain", "Prompt Engineering", "Vector Search", "Embeddings", "NLP", "Model Evaluation"],
  },
  {
    id: "data-infra",
    label: "Data, Infra & Tools",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "SQLAlchemy", "Vector Databases", "AWS", "Git"],
  },
];

export const experience = [
  {
    role: "AI Intern",
    org: "Enzigma Solutions LLP",
    date: "Jan 2025 – Mar 2025",
    bullets: [
      "Engineered a semantic vector search pipeline on MongoDB, replacing keyword matching with pre-trained embeddings and custom aggregation pipelines to surface conceptually similar results, not just exact matches.",
      "Redesigned prompt templates across multiple production use cases — iterating on structure, few-shot examples, and constraints — to raise consistency and accuracy of LLM outputs before hand-off to the product team.",
    ],
  },
  {
    role: "Python Developer Intern",
    org: "JhaMobi Technologies Pvt. Ltd.",
    date: "Jun 2024 – Aug 2024",
    bullets: [
      "Built and deployed a full-stack book rental platform (Django + Bootstrap) covering catalog, checkout, and user account flows within an 8-week internship.",
    ],
  },
  {
    role: "UI/UX Designer",
    org: "Marva AI LLP",
    date: "Jun 2023 – Aug 2023",
    bullets: [
      "Designed end-to-end UI/UX for a food recommendation app in Figma — from user flows and wireframes through high-fidelity, branded prototypes.",
      "Implemented the approved designs as a responsive front-end (Bootstrap + Django), owning the full loop from design system to shipped UI.",
    ],
  },
];

export const projects = [
  {
    id: "querypal",
    name: "QueryPal",
    tagline: "Natural language to SQL, with per-account data isolation",
    description:
      "Ask a database a question in plain English and get back validated SQL, a results table, and an auto-picked chart. A two-agent LLM pipeline handles SQL generation and chart selection separately; a safety validator independently blocks anything but a read, regardless of what the model was told.",
    stack: ["Streamlit", "LangChain", "Groq Llama 3.3", "Supabase", "Plotly"],
    github: "https://github.com/KirtiK07/QueryPal",
    live: "https://6j5dr9asfjw4ooeqwlhvp5.streamlit.app/",
    flow: ["English question", "SQL query", "Chart + insight"],
  },
  {
    id: "codesense-ai",
    name: "CodeSense AI",
    tagline: "ML defect-risk model + independent LLM code review",
    description:
      "A Random Forest model trained on 10,885 real NASA software modules flags code likely to contain defects — classifying correctly about 78 times out of 100 in testing, with SMOTE applied only to training data so that number isn't inflated by class imbalance. Paired with an independent Gemini-based reviewer across 5 languages.",
    stack: ["scikit-learn", "imbalanced-learn", "Gemini API", "Radon / Lizard", "Streamlit"],
    github: "https://github.com/KirtiK07/CodeSense-AI",
    live: "https://codesense-ai-46bajkw35e5m7xtpvwtwvj.streamlit.app/",
    flow: ["Source code", "Risk score", "AI review"],
  },
  {
    id: "vector-search",
    name: "Semantic Vector Search Engine",
    tagline: "Embeddings + FAISS over MongoDB",
    description:
      "An Express + MongoDB service that indexes employee and department records as GloVe embeddings and serves similarity search through a FAISS index — a query finds conceptually related records, not just exact keyword matches.",
    stack: ["Node.js / Express", "MongoDB", "GloVe Embeddings", "FAISS"],
    github: "https://github.com/KirtiK07/vector-search-mongodb",
    live: null,
    flow: ["Query", "Embedding", "Nearest match"],
  },
  {
    id: "schemacraft",
    name: "SchemaCraft",
    tagline: "Plain-English prompt to database schema",
    description:
      "Turns a plain-English description of an app into a relational schema — powered by a localized, quantized LLM, so it runs without a cloud API.",
    stack: ["Python", "Local Quantized LLM", "Prompt Engineering"],
    github: "https://github.com/KirtiK07/SchemaCraft",
    live: null,
    flow: ["Prompt", "Local LLM", "Schema"],
  },
  {
    id: "ai-writer",
    name: "AI Writing Assistant with Tone Control",
    tagline: "Fully offline, 6-tone writing tool",
    description:
      "A fully offline, API-key-free writing tool: 6 tones, configurable length/format/audience, running entirely on a local Ollama model. Built as an embeddable API layer rather than a standalone app.",
    stack: ["Python", "Flask", "Ollama", "JavaScript"],
    github: "https://github.com/KirtiK07/AI-toned-writer-assistant",
    live: null,
    flow: ["Draft + tone", "Local model", "Styled output"],
  },
];

// Nodes for the signature pipeline animation (hero backdrop + interactive
// hover labels) — the actual throughline across QueryPal, SchemaCraft, and
// the vector search work: natural language in, a model/search step, a
// structured result out.
export const pipelineNodes = [
  { id: "input", label: "Natural Language Input", x: 12, y: 50 },
  { id: "vector", label: "Embedding / Vector Search", x: 50, y: 22 },
  { id: "agent", label: "LLM Agent", x: 50, y: 78 },
  { id: "output", label: "Structured Output", x: 88, y: 50 },
];
export const pipelineEdges = [
  ["input", "vector"],
  ["input", "agent"],
  ["vector", "output"],
  ["agent", "output"],
];
