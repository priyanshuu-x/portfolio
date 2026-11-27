// Everything here comes from Priyanshu's resume and the previous site. Nothing invented.

export const links = {
  email: "priyanshuuux@gmail.com",
  github: "https://github.com/priyanshuu-x",
  linkedin: "https://linkedin.com/in/priyanshusingh-aidev",
};

export const about = {
  text: "I build Generative AI systems that survive contact with reality: multi-agent RAG pipelines, MCP tool-calling servers, and the evals, guardrails and observability that keep them honest. I own projects end to end, from retrieval and agent orchestration to Dockerized deployment and CI/CD, and I measure every system for quality, latency and cost instead of assuming it works.",
  facts: [
    { k: "Studying", v: "B.Tech in Computer Science and Engineering at Bennett University, expected May 2027" },
    { k: "Based in", v: "Greater Noida, India" },
    { k: "Looking for", v: "AI engineering internships for 2026–27" },
  ],
};

// Straight from the resume's Skills block; its long "Technical" line is split in two.
export const skills: { title: string; tags: string[] }[] = [
  { title: "LLMs and agents", tags: ["LLMs", "AI Agents", "Multi-Agent Systems", "RAG", "Tool Calling", "Prompt Engineering"] },
  { title: "Foundations", tags: ["Python", "Machine Learning", "Deep Learning", "REST APIs", "SQL"] },
  { title: "Frameworks", tags: ["LangChain", "LangGraph", "LangSmith", "DeepEval", "PyTorch", "Hugging Face", "FastAPI", "Streamlit"] },
  { title: "LLM APIs", tags: ["Groq", "OpenAI-compatible APIs", "Hugging Face open-source models"] },
  { title: "Tools", tags: ["Docker", "Git", "GitHub Actions (CI/CD)", "PostgreSQL", "pgvector", "Qdrant", "Chroma", "FAISS", "Redis"] },
];

export type Project = {
  name: [string, string];
  line: string;
  desc: string;
  metrics: { v: string; l: string }[];
  tech: string[];
  href: string;
  theme: { ground: string; pattern: { fg: string; bg: string; accent: string } };
};

export const projects: Project[] = [
  {
    name: ["Ticket", "Pilot"],
    line: "Four agents. Zero wrong refunds.",
    desc: "A multi-agent support system on a stateful LangGraph. A standalone MCP server enforces refund rules and order ownership server-side, and a human approves high-value refunds.",
    metrics: [{ v: "19/19", l: "correct outcomes" }, { v: "0", l: "wrong refunds" }, { v: "51", l: "tests in CI" }],
    tech: ["LangGraph", "MCP", "FastAPI", "Postgres", "pgvector", "Docker"],
    href: "https://github.com/priyanshuu-x/ticketpilot",
    theme: { ground: "bg-sindoor", pattern: { fg: "#0E7C7B", bg: "#F1DFB6", accent: "#E0287E" } },
  },
  {
    name: ["Paper", "Pilot"],
    line: "Answers that cite the page.",
    desc: "RAG over 20 arXiv GenAI papers with citations down to section and page. Hybrid BGE and BM25 search fused with RRF, cross-encoder reranking, and a confidence gate that refuses off-topic questions.",
    metrics: [{ v: "0.89", l: "groundedness" }, { v: "0.87", l: "answer relevance" }, { v: "3/3", l: "injections blocked" }],
    tech: ["Docling", "Qdrant", "BGE", "BM25", "DeepEval", "LangSmith"],
    href: "https://github.com/priyanshuu-x/PaperPilot",
    theme: { ground: "bg-mor", pattern: { fg: "#E2401F", bg: "#F1DFB6", accent: "#F5B21B" } },
  },
  {
    name: ["LLM", "Gateway"],
    line: "Route, cache, guard, observe.",
    desc: "An OpenAI-compatible endpoint on FastAPI that routes across two Groq models with fallback, behind Redis caching, rate limits and prompt-injection and PII guardrails.",
    metrics: [{ v: "2", l: "real bypasses caught" }, { v: "6", l: "case regression set" }, { v: "2", l: "models with fallback" }],
    tech: ["FastAPI", "Redis", "Groq", "Rate limiting", "Guardrails"],
    href: "https://github.com/priyanshuu-x/llm-gateway",
    theme: { ground: "bg-rani", pattern: { fg: "#0B5D3B", bg: "#F1DFB6", accent: "#F5B21B" } },
  },
];
