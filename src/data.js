// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file (and swap the PDF
//  in /public) to update the portfolio — push to GitHub and Vercel
//  redeploys automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Kirti Kolare",
  firstName: "Kirti",
  role: "AI/ML Engineer",
  location: "Pune, Maharashtra, India",
  email: "kirti.kolare.work@gmail.com",
  // Where contact-form messages are delivered (via formsubmit.co). After activating,
  // you can replace this with the random alias FormSubmit emails you, to hide your address.
  formEmail: "kirti.kolare.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/kirtikolare",
  github: "https://github.com/KirtiK07",
  // Keep the filename the same when you replace your resume in /public
  resume: "/KIRTI_KOLARE_Resume.pdf",
  tagline:
    "I build end-to-end AI systems — from data and model training to LLM applications served through APIs, each benchmarked against a baseline.",
  about:
    "I'm an AI/ML engineer focused on machine learning, deep learning, NLP, generative AI and data science in Python. I like taking ideas all the way from exploratory analysis to a deployed product: training and comparing models, building RAG and agent pipelines, and shipping them behind FastAPI backends and clean UIs. I care about measurable results, so every project ships with numbers. Currently pursuing my M.Sc. in Computer Science and open to full-time roles.",
  roles: ["Machine Learning", "Deep Learning & NLP", "Generative AI & LLMs", "Data Science"],
};

export const stats = [
  { value: "3", label: "AI/ML internships" },
  { value: "9.0", label: "M.Sc. CGPA" },
  { value: "1", label: "International publication" },
  { value: "6+", label: "Deployed AI projects" },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  { group: "Machine Learning", items: ["scikit-learn", "Classification", "Predictive modelling", "Feature engineering", "EDA", "Matplotlib"] },
  { group: "Deep Learning & NLP", items: ["PyTorch", "Neural networks", "Transformers", "Hugging Face", "Embeddings", "Quantization"] },
  { group: "Generative AI", items: ["LLMs", "RAG", "LangChain", "AI agents", "Prompt engineering", "Vector search"] },
  { group: "Data & Databases", items: ["Pandas", "NumPy", "Jupyter", "Power BI", "PostgreSQL", "MongoDB", "Redis"] },
  { group: "Back-end & Cloud", items: ["FastAPI", "Django", "Node.js", "REST APIs", "WebSockets", "AWS", "Azure", "Docker", "Streamlit"] },
];

export const experiences = [
  {
    title: "AI/ML Engineering Intern",
    company: "Purpleant Technologies Pvt. Ltd.",
    note: "Project: Wrrk.ai — an AI-powered multi-channel CRM platform",
    date: "Jul 2026 – Oct 2026",
    color: "#8b5cf6",
    initials: "PT",
    points: [
      "Engineered conversational AI features across Wrrk.ai's voice-agent, WhatsApp and AI Hub modules.",
      "Built the analytics, unified inbox and email integration modules, unifying multi-channel customer communication.",
      "Ran technical product demos for prospective clients, mapping AI capabilities to business use cases in pre-sales.",
    ],
  },
  {
    title: "AI Intern",
    company: "Enzigma Solutions LLP",
    date: "Jan 2025 – Mar 2025",
    color: "#22d3ee",
    initials: "EZ",
    points: [
      "Replaced keyword lookup with embedding-based semantic search: encoded MongoDB records as GloVe vectors and served nearest-neighbour retrieval through a FAISS index behind a Node.js/Express REST API.",
      "Redesigned LLM prompt templates across production use cases, improving output consistency and response accuracy.",
      "Iterated on prompts through LLM output evaluations with engineers; presented findings to stakeholders.",
    ],
  },
  {
    title: "Python Developer Intern",
    company: "JhaMobi Technologies Pvt. Ltd.",
    date: "Jun 2024 – Aug 2024",
    color: "#ec4899",
    initials: "JM",
    points: [
      "Built and deployed a full-stack Django book rental platform (ORM models, server-side views, Bootstrap UI) in 8 weeks.",
    ],
  },
];

const gh = (repo) => `https://github.com/KirtiK07/${repo}`;

export const projects = [
  {
    name: "AutoCare AI",
    subtitle: "Engine Fault Prediction & RAG Assistant",
    summary:
      "Predicts engine faults from sensor data and answers diagnostic questions grounded in the service manual, with page citations.",
    highlights: [
      "Compared 5 models (PyTorch network, gradient boosting, random forest, logistic regression, baseline) on 19.5K engine sensor readings; tuned for ≥0.85 recall and selected on ROC-AUC and MCC.",
      "RAG assistant over 2,903 manual chunks with page citations and an NLI guardrail: 100% hit@5, 88% supported claims.",
      "FastAPI backend, React frontend, Dockerised and deployed.",
    ],
    metric: { value: "100%", label: "hit@5 retrieval" },
    tags: [
      { name: "PyTorch", color: "tag-violet" },
      { name: "scikit-learn", color: "tag-cyan" },
      { name: "FastAPI", color: "tag-green" },
      { name: "Chroma", color: "tag-pink" },
      { name: "React", color: "tag-amber" },
    ],
    gradient: "from-violet-600/40 via-indigo-600/20 to-cyan-500/30",
    icon: "engine",
    github: gh("autocare-ai"),
    live: "https://autocare-ai-mauve.vercel.app",
  },
  {
    name: "TinyGPT-Opt",
    subtitle: "GPT from Scratch, Optimized",
    summary:
      "A 30M-parameter GPT-style transformer written from scratch in PyTorch, with a tested ladder of training and inference optimizations.",
    highlights: [
      "3.97× training throughput and 31% less GPU memory at unchanged validation loss (mixed precision, torch.compile).",
      "15× generation throughput with KV-cache and batching.",
      "int8 quantization runs 2.25× faster on CPU.",
    ],
    metric: { value: "3.97×", label: "training throughput" },
    tags: [
      { name: "PyTorch", color: "tag-violet" },
      { name: "Mixed precision", color: "tag-cyan" },
      { name: "torch.compile", color: "tag-pink" },
      { name: "Quantization", color: "tag-green" },
    ],
    gradient: "from-fuchsia-600/40 via-purple-700/20 to-indigo-500/30",
    icon: "brain",
    github: gh("tinygpt-opt"),
    live: "https://kirtik07.github.io/tinygpt-opt/",
  },
  {
    name: "LLM Cost Router",
    subtitle: "Cost-Aware Multi-Model Router with Semantic Cache",
    summary:
      "Routes each query to the cheapest model that can handle it, and serves repeated questions from a semantic cache.",
    highlights: [
      "Learned difficulty classifier picks the cheapest capable model across Groq and Gemini.",
      "Redis-backed semantic cache short-circuits near-duplicate queries.",
      "~23% lower cost at the lowest median latency versus single-model baselines.",
    ],
    metric: { value: "~23%", label: "lower cost" },
    tags: [
      { name: "FastAPI", color: "tag-green" },
      { name: "Redis", color: "tag-pink" },
      { name: "Groq", color: "tag-amber" },
      { name: "Gemini", color: "tag-cyan" },
      { name: "scikit-learn", color: "tag-violet" },
    ],
    gradient: "from-cyan-500/40 via-sky-700/20 to-violet-600/30",
    icon: "route",
    github: gh("llm-cost-router"),
    live: null,
  },
  {
    name: "QueryPal",
    subtitle: "NL-to-SQL Agent with Multi-Tenant Isolation",
    summary:
      "Ask your data questions in plain English — a self-correcting NL-to-SQL agent with per-account schema isolation and a validated safety layer.",
    highlights: [
      "Two-agent pipeline turns plain English into validated, self-correcting SQL.",
      "Per-account isolation so tenants can only ever see their own data.",
      "Passes 16/16 on its safety test battery.",
    ],
    metric: { value: "16/16", label: "safety tests passed" },
    tags: [
      { name: "LangChain", color: "tag-green" },
      { name: "Llama 3.3", color: "tag-violet" },
      { name: "Groq", color: "tag-amber" },
      { name: "Supabase", color: "tag-cyan" },
      { name: "Streamlit", color: "tag-pink" },
    ],
    gradient: "from-emerald-500/40 via-teal-700/20 to-cyan-500/30",
    icon: "database",
    github: gh("QueryPal"),
    live: "https://6j5dr9asfjw4ooeqwlhvp5.streamlit.app/",
  },
  {
    name: "Voice Triage Agent",
    subtitle: "Interruptible Voice Agent for Support Tickets",
    summary:
      "A real-time voice agent for support-ticket triage that callers can interrupt mid-reply, like talking to a person.",
    highlights: [
      "Streaming pipeline over WebSockets: Silero VAD → faster-whisper STT → LLM → Piper TTS.",
      "77 ms median barge-in cutoff when the caller starts speaking.",
      "2.2 s median recovery across 5 interruption scenarios.",
    ],
    metric: { value: "77 ms", label: "median cutoff" },
    tags: [
      { name: "FastAPI", color: "tag-green" },
      { name: "WebSocket", color: "tag-cyan" },
      { name: "Silero VAD", color: "tag-violet" },
      { name: "faster-whisper", color: "tag-pink" },
      { name: "Piper TTS", color: "tag-amber" },
    ],
    gradient: "from-pink-500/40 via-rose-700/20 to-violet-600/30",
    icon: "mic",
    github: gh("voice-triage-agent"),
    live: "https://voice-triage-agent.vercel.app",
  },
  {
    name: "CodeSense AI",
    subtitle: "ML + LLM Code Review Platform · Published",
    summary:
      "Multi-language code review combining an ML defect-risk model trained on NASA JM1 with an independent Gemini-based LLM reviewer, side by side.",
    highlights: [
      "Data-grounded defect-risk score from a model trained on the NASA JM1 dataset.",
      "Independent LLM review with Gemini for qualitative feedback.",
      "Presented at SSAIP-IC26, INTI International University (Aug 2026).",
    ],
    metric: { value: "SSAIP-IC26", label: "conference paper" },
    tags: [
      { name: "Python", color: "tag-cyan" },
      { name: "scikit-learn", color: "tag-violet" },
      { name: "Gemini", color: "tag-amber" },
      { name: "Streamlit", color: "tag-pink" },
    ],
    gradient: "from-amber-500/40 via-orange-700/20 to-pink-600/30",
    icon: "code",
    github: gh("CodeSense-AI"),
    live: "https://codesense-ai-46bajkw35e5m7xtpvwtwvj.streamlit.app/",
  },
];

export const publication = {
  title:
    "A Multi-Language Intelligent Code Review and Software Quality Assessment Platform Combining ML and LLM",
  venue:
    "SSAIP-IC26 — International Conference on AI and Mobile Technologies, INTI International University",
  date: "Aug 2026",
};

export const education = [
  { degree: "M.Sc. Computer Science", school: "Indira University, School of Information Technology", score: "CGPA 9.0/10", date: "2025 – 2027" },
  { degree: "B.Sc. Data Science", school: "Symbiosis Skills & Professional University", score: "CGPA 8.9/10", date: "2022 – 2025" },
];

export const leadership = [
  "Represented Indira University at Climate Corps Summer School 2026, Korea University, Seoul (49 countries), and authored an AI & Energy research proposal.",
  "PG LinkedIn Learning Ambassador, Indira University; represented SOIT at the LinkedIn office for Campus Connect 2025.",
];
