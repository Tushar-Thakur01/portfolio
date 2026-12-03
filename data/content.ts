/**
 * ALL editable site content lives in this file.
 *
 * Rules used when this file was generated:
 *  - Facts come ONLY from Tushar's resume. Nothing was invented.
 *  - Anything the resume did not provide is a placeholder starting with "TODO".
 *    Links that start with "TODO" are hidden on the production site and shown as
 *    "[TODO]" during `npm run dev`, so you can't miss them.
 *  - Case-study "learned" / "improve" sections are DRAFTS inferred from the resume
 *    bullets. Edit them to match your real experience, then set `reviewed: true`.
 */

export const isTodo = (v?: string) => !v || v.startsWith("TODO");

// ---------------------------------------------------------------- SITE / HERO
export const site = {
  name: "Tushar Thakur",
  shortName: "tushar",
  headline: "Backend engineer building AI-powered systems",
  description:
    "Portfolio of Tushar Thakur: Software Engineer (SDE) and AI/ML Engineer. Backend systems, APIs, RAG pipelines, MCP servers and research on AI and Clinical ML.",
  intro: [
    "I build backend services, APIs and retrieval-augmented (RAG) pipelines in Python and TypeScript.",
    "B.Tech and M.Tech in CSE from NIT Hamirpur, with research on AI and Clinical ML (interpretable machine learning for clinical diagnosis, plus long-document summarization).",
  ],
  email: "thakurtushar121@gmail.com",
  // Put your resume PDF at /public/Tushar_Thakur_Resume.pdf (see README).
  resume: "/Tushar_Thakur_Resume.pdf",
  links: {
    github: "https://github.com/Tushar-Thakur01",
    linkedin: "https://www.linkedin.com/in/tushar-thakur-823a70221/",
    leetcode: "https://leetcode.com/u/thakurtushar121/",
    codechef: "https://www.codechef.com/users/asura_01",
    codolio: "https://codolio.com/profile/Tushar121",
  },
};

// ---------------------------------------------------------------------- ABOUT
export const about = {
  paragraphs: [
    "I earned my B.Tech and M.Tech in Computer Science and Engineering from NIT Hamirpur and like the part of software that sits behind the screen: data models, APIs, retrieval, and making systems behave well when real data gets messy.",
    "My projects sit where backend engineering meets AI. I've built a GitHub repository intelligence platform with MCP, a tool for modernizing JavaScript code with human approval and test verification, and a RAG engine that answers questions from PDFs. My research focuses on AI and Clinical ML—interpretable machine learning for clinical diagnosis, plus long-document summarization.",
  ],
  interests: [
    "Backend systems and APIs (REST, GraphQL)",
    "RAG and LLM tooling (embeddings, vector search, MCP)",
    "AI & ML (Explainable AI, Interpretable Machine Learning)",
  ],
  lookingFor:
    "Open to full-time Software Engineer (SDE) and AI/ML Engineer roles, building backend systems, APIs and AI-powered products.",
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      school: "National Institute of Technology, Hamirpur",
      period: "Dec 2021 – Jun 2025",
    },
    {
      degree: "M.Tech in Computer Science and Engineering",
      school: "National Institute of Technology, Hamirpur",
      period: "Jul 2025 – Jun 2026",
    },
  ],
};

// ------------------------------------------------------------------- PROJECTS
export type Stage = { label: string; nodes: { name: string; note?: string }[] };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  tags: string[];
  github: string;
  demo: string;
  video?: string;
  highlights: string[];
  caseStudy: {
    reviewed: boolean; // set true once you've edited the drafted sections
    problem: string;
    architecture: Stage[];
    architectureCaption: string;
    decisions: { title: string; body: string; tradeoff: string }[];
    stack: { group: string; items: string[] }[];
    learned: string[];
    improve: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "reporadar",
    name: "RepoRadar",
    kind: "Open-Source Intelligence Platform",
    summary:
      "Full-stack platform that tracks GitHub repository momentum with a weighted trending score, dual GraphQL/REST APIs and an MCP server for AI agents.",
    tags: ["Next.js", "TypeScript", "GraphQL", "REST", "Prisma", "PostgreSQL", "MCP", "Ollama"],
    github: "https://github.com/Tushar-Thakur01/repo-radar",
    demo: "https://repo-radar-alpha.vercel.app/",
    video: "https://www.loom.com/share/cc9898d298904326836b11897dab4235",
    highlights: [
      "Weighted trending algorithm combining star growth, push recency and popularity into a normalized score",
      "Discovery engine with API rate-limit tracking, repository deduplication and periodic metric snapshots",
      "Dual GraphQL and REST APIs, plus an MCP server exposing 9 tools over HTTP, stdio and a browser inspector",
      "Hybrid analysis engine (Ollama with a deterministic fallback) and a database-grounded chat assistant",
    ],
    caseStudy: {
      reviewed: false,
      problem:
        "Raw star totals favor old, established repositories and say little about what is gaining traction right now. RepoRadar needed a way to surface repositories with real momentum, show how they grew over time, and make that data queryable by both people and AI agents.",
      architectureCaption:
        "Data flows left to right (top to bottom on mobile): ingest from GitHub, store with history, compute scores and analysis, serve over three interfaces.",
      architecture: [
        {
          label: "Ingest",
          nodes: [
            { name: "GitHub API" },
            { name: "Discovery engine", note: "rate-limit tracking, deduplication" },
          ],
        },
        {
          label: "Store",
          nodes: [{ name: "PostgreSQL + Prisma", note: "repositories and periodic metric snapshots" }],
        },
        {
          label: "Compute",
          nodes: [
            { name: "Trending score", note: "star growth, push recency, popularity" },
            { name: "Analysis engine", note: "Ollama, deterministic fallback" },
          ],
        },
        {
          label: "Serve",
          nodes: [
            { name: "GraphQL API" },
            { name: "REST API" },
            { name: "MCP server", note: "9 tools: HTTP, stdio, inspector" },
          ],
        },
        {
          label: "Consume",
          nodes: [
            { name: "Next.js UI", note: "trends and growth charts" },
            { name: "AI agents" },
            { name: "Chat assistant", note: "grounded in the database" },
          ],
        },
      ],
      decisions: [
        {
          title: "A weighted, normalized trending score",
          body: "Star growth, push recency and popularity are combined into one normalized score, so repositories of very different sizes can be ranked together.",
          tradeoff:
            "The weights are a heuristic and need tuning; in exchange the ranking is explainable and not dominated by already-famous repositories.",
        },
        {
          title: "Periodic metric snapshots",
          body: "Metrics are captured on a schedule instead of only keeping the latest value, which is what makes historical star-growth visualization possible.",
          tradeoff: "Storage grows over time and snapshots must keep running, but growth over time is the core signal.",
        },
        {
          title: "Rate-limit tracking and deduplication in discovery",
          body: "The discovery engine tracks GitHub API rate limits and deduplicates repositories found through different paths.",
          tradeoff: "More bookkeeping in the ingest layer, but discovery stays within API limits and the data stays clean.",
        },
        {
          title: "Both GraphQL and REST",
          body: "GraphQL gives clients flexible queries; REST keeps simple integrations simple.",
          tradeoff: "Two API surfaces to maintain and keep consistent.",
        },
        {
          title: "MCP server over HTTP, stdio and a browser inspector",
          body: "Exposing 9 tools through MCP lets AI agents use the platform directly. Multiple transports cover remote and local clients, and the inspector makes the tools easy to try and debug.",
          tradeoff: "More transports to test, in exchange for working with more kinds of agent clients.",
        },
        {
          title: "Ollama with a deterministic fallback",
          body: "Architectural summaries come from a local model when available and from a rule-based path otherwise, so the feature does not depend on a model being up.",
          tradeoff: "The fallback output is less rich than the model's.",
        },
      ],
      stack: [
        { group: "App", items: ["Next.js", "TypeScript"] },
        { group: "APIs", items: ["GraphQL", "REST", "MCP"] },
        { group: "Data", items: ["PostgreSQL", "Prisma"] },
        { group: "AI", items: ["Ollama"] },
      ],
      learned: [
        "A ranking score is only useful if its inputs are observable and the formula can be explained.",
        "External API quotas are a design constraint of the ingest layer, not an afterthought.",
        "Grounding an assistant in your own database keeps its answers checkable.",
      ],
      improve: [
        "Add automated tests around the scoring function and the rate-limit tracker.",
        "Add monitoring and alerting for the snapshot jobs.",
        "Evaluate the assistant's answers against the stored data.",
      ],
    },
  },
  {
    slug: "modernize-ai",
    name: "ModernizeAI",
    kind: "AI-Powered Code Modernization",
    summary:
      "Analyzes JavaScript repositories for deprecated APIs and dependency cycles, proposes scoped changes for review, and verifies approved changes in Docker.",
    tags: ["Next.js", "FastAPI", "Tree-sitter", "NetworkX", "Docker", "SQLite", "Ollama", "Gemini"],
    github: "https://github.com/Tushar-Thakur01/modernize-ai",
    demo: "https://modernize-ai-showcase.onrender.com/",
    video: "https://www.loom.com/share/9f6e0a3fd2154ddca5e98b0f5e4cae70",
    highlights: [
      "Tree-sitter and NetworkX analysis for deprecated APIs, dependency cycles and transitive change impact",
      "Interactive dependency graph and source review with React Flow and Monaco Editor",
      "Scoped modernization plans using Ollama and Gemini, with explicit approval, isolated Git snapshots and rollback",
      "Restricted Docker verification with baseline and post-change tests, SSE progress and exportable Git patches",
      "Resolved a deprecated API finding in the Commerce API demo with all 4 tests passing before and after the change",
    ],
    caseStudy: {
      reviewed: false,
      problem:
        "Updating a deprecated API in a JavaScript repository can affect code several dependencies away. ModernizeAI maps those dependencies, lets a reviewer approve a scoped change, and compares test results before and after applying it.",
      architectureCaption:
        "Analyze the repository, review a scoped plan, apply the approved change in isolation, and verify it before exporting a patch.",
      architecture: [
        {
          label: "Analyze",
          nodes: [
            { name: "Tree-sitter", note: "JavaScript parsing" },
            { name: "NetworkX", note: "dependency cycles and change impact" },
          ],
        },
        {
          label: "Review",
          nodes: [
            { name: "Ollama and Gemini", note: "scoped modernization plans" },
            { name: "React Flow and Monaco Editor", note: "dependency graph, source and proposed changes" },
          ],
        },
        {
          label: "Apply",
          nodes: [{ name: "Git snapshots", note: "explicit approval, isolated changes and rollback" }],
        },
        {
          label: "Verify",
          nodes: [
            { name: "Restricted Docker runs", note: "baseline and post-change tests with SSE progress" },
            { name: "Git patch", note: "exportable changes" },
          ],
        },
      ],
      decisions: [
        {
          title: "Dependency analysis before planning",
          body: "Tree-sitter and NetworkX let a reviewer trace dependencies and see which parts of the repository a proposed change could affect.",
          tradeoff: "The impact analysis depends on which dependencies the parser can resolve.",
        },
        {
          title: "Explicit approval and isolated Git snapshots",
          body: "Reviewers approve scoped plans before the changes are applied, and snapshots make rollback possible.",
          tradeoff: "Each plan requires a review step before it can be applied.",
        },
        {
          title: "Baseline and post-change verification",
          body: "Restricted Docker runs compare test results before and after the change. All 4 tests passed in both runs when the Commerce API demo was updated.",
          tradeoff: "Running the suite twice takes more time and the comparison depends on test coverage.",
        },
      ],
      stack: [
        { group: "App", items: ["Next.js", "FastAPI", "SQLite"] },
        { group: "Analysis and review", items: ["Tree-sitter", "NetworkX", "React Flow", "Monaco Editor"] },
        { group: "AI", items: ["Ollama", "Google Gemini API"] },
        { group: "Verification", items: ["Docker", "Git", "SSE"] },
      ],
      learned: [
        "A dependency graph helps reviewers see how a local code change can affect other files.",
        "Baseline test results give reviewers a reference for evaluating the same tests after a change.",
      ],
      improve: [
        "Evaluate change-impact analysis and verification on more JavaScript repositories.",
      ],
    },
  },
  {
    slug: "omnidoc-ai",
    name: "OmniDoc AI",
    kind: "RAG Document Question Answering Engine",
    summary:
      "Ask questions about uploaded PDFs. Documents are chunked, embedded with Gemini, indexed in FAISS and retrieved by similarity to answer in context.",
    tags: ["Python", "LangChain", "Google Gemini API", "FAISS", "Streamlit"],
    github: "https://github.com/Tushar-Thakur01/omnidoc-ai",
    demo: "https://omnidoc-ai-qklt5qyjf6nwtiknsd4w3h.streamlit.app/",
    highlights: [
      "RAG application answering questions from uploaded PDFs with LangChain, Gemini APIs and Streamlit",
      "RecursiveCharacterTextSplitter pipeline with configurable chunk size and overlap to preserve context",
      "Dense embeddings from Google Gemini stored in FAISS for efficient similarity search",
      "Nearest-neighbor retrieval of relevant chunks for context-aware answers",
    ],
    caseStudy: {
      reviewed: false,
      problem:
        "Reading a long PDF to find one answer is slow, and asking a language model about a document it has never seen produces guesses. OmniDoc AI retrieves the relevant passages first so the answer is based on the document itself.",
      architectureCaption:
        "The indexing path (upload to FAISS) runs once per document; the query path (retrieve, answer) runs on every question.",
      architecture: [
        { label: "Upload", nodes: [{ name: "PDF upload", note: "Streamlit UI" }] },
        {
          label: "Chunk",
          nodes: [{ name: "Text splitter", note: "RecursiveCharacterTextSplitter, configurable size and overlap" }],
        },
        { label: "Embed", nodes: [{ name: "Gemini embeddings", note: "dense vectors per chunk" }] },
        { label: "Index", nodes: [{ name: "FAISS", note: "vector similarity search" }] },
        {
          label: "Answer",
          nodes: [
            { name: "Nearest-neighbor retrieval", note: "relevant chunks for the query" },
            { name: "Gemini", note: "context-aware answer" },
          ],
        },
      ],
      decisions: [
        {
          title: "Recursive splitting with configurable size and overlap",
          body: "Chunk size and overlap are parameters, so context at chunk boundaries can be preserved and tuned per document type.",
          tradeoff:
            "Bigger chunks carry more context but make retrieval less precise; more overlap preserves continuity but enlarges the index.",
        },
        {
          title: "Dense embeddings with FAISS",
          body: "Gemini embeddings capture meaning rather than keywords, and FAISS gives efficient nearest-neighbor search over them.",
          tradeoff: "Embedding calls cost latency and API usage at indexing time, paid once per document.",
        },
        {
          title: "Retrieve first, then answer",
          body: "Only the chunks closest to the question are passed to the model, which keeps answers tied to the document.",
          tradeoff: "If retrieval misses the right chunk, the answer suffers, so retrieval quality is the thing to measure.",
        },
        {
          title: "LangChain and Streamlit for a fast end-to-end loop",
          body: "LangChain supplies the splitting and retrieval building blocks and Streamlit gives a working UI without a separate frontend.",
          tradeoff: "Fast to build, but Streamlit is not a production frontend.",
        },
      ],
      stack: [
        { group: "Language", items: ["Python"] },
        { group: "RAG", items: ["LangChain", "FAISS"] },
        { group: "Models", items: ["Google Gemini API"] },
        { group: "UI", items: ["Streamlit"] },
      ],
      learned: [
        "Chunking choices affect answer quality as much as the model does.",
        "Retrieval and generation fail differently, so they should be evaluated separately.",
      ],
      improve: [
        "Add a retrieval evaluation set (question, expected passage) to tune chunk size and overlap with numbers.",
        "Show source passages next to each answer so it can be verified.",
        "Persist the index so documents don't need re-embedding after a restart.",
      ],
    },
  },
];

// ----------------------------------------------------------------- EXPERIENCE
export const experience = [
  {
    role: "Application Engineering Analyst Intern",
    company: "Accenture",
    location: "Chennai, India",
    period: "May 2025 – Jul 2025",
    bullets: [
      "Worked on an existing Python-based business application, understanding its codebase and making updates to support application features.",
      "Developed Python scripts to validate input data, handle missing values and automate routine data processing tasks.",
      "Used SQL queries to retrieve and verify records from application databases while investigating data-related issues.",
      "Fixed bugs, tested updated features and documented changes to help the team maintain application quality and reliability.",
    ],
  },
];

// ------------------------------------------------------------------- RESEARCH
export const research: {
  upcoming: { title: string; event: string; place: string; date?: string };
  papers: {
    title: string;
    venue: string;
    status: string;
    summary: string;
    whyItMatters: string;
    highlights?: string;
  }[];
} = {
  upcoming: {
    title: "Interpretable Feature Selection for Breast Cancer Diagnosis: A Comparative Study of ElasticNet and SHAP",
    event: "7th International Conference on Future of Preventive Medicine and Public Health",
    place: "Vienna, Austria",
  },
  papers: [
    {
      title: "Long Document Summarization Pipeline",
      venue: "NGNDAI-2026",
      status: "Paper",
      summary:
        "A two-stage approach for condensing long documents: an extractive step picks out the most important content and an abstractive step rewrites it into a fluent summary.",
      whyItMatters: "Helps condense long documents into fluent summaries by selecting key content first.",
      highlights: "14% ROUGE-L improvement over baseline methods.",
    },
    {
      title: "Feature Selection Framework for Clinical Diagnosis",
      venue: "ANTIC-2025",
      status: "Paper",
      summary:
        "An interpretable machine learning framework for breast cancer diagnosis that uses ElasticNet and SHAP to choose and explain the features a model relies on.",
      whyItMatters: "Helps explain which features drive a diagnosis model's predictions.",
      highlights: "Interpretable feature selection for breast cancer diagnosis using ElasticNet and SHAP.",
    },
    {
      title: "Interpretable Feature Selection for Breast Cancer Diagnosis: A Comparative Study of ElasticNet and SHAP",
      venue: "7th International Conference on Future of Preventive Medicine and Public Health, Vienna, Austria",
      status: "Upcoming presentation",
      summary:
        "A comparison of ElasticNet and SHAP as interpretable feature-selection methods for breast cancer diagnosis.",
      whyItMatters: "Helps explain which features drive a diagnosis model's predictions.",
      highlights: "Comparative study of ElasticNet and SHAP as interpretable feature-selection methods for clinical diagnosis.",
    },
  ],
};

// --------------------------------------------------------------------- SKILLS
export const skills = [
  { group: "Languages", items: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "C"] },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Socket.io",
      "Redis",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Prisma",
    ],
  },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Streamlit", "React Flow", "Monaco Editor"] },
  {
    group: "AI/ML",
    items: ["RAG", "LangChain", "Vector Databases", "FAISS", "Google Gemini API", "Ollama", "MCP", "Agentic Workflows"],
  },
  {
    group: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "System Design",
    ],
  },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Tree-sitter", "NetworkX"] },
];

// ---------------------------------------------------------------- CODING PROFILE
export const coding = [
  { label: "DSA problems solved", value: "500+", href: site.links.codolio, cta: "View proof" },
  { label: "CodeChef", value: "3★", href: site.links.codechef, cta: "View profile" },
  { label: "LeetCode", value: "Knight", href: site.links.leetcode, cta: "View profile" },
];

// -------------------------------------------------------------------- CHAT
export const chatStarters = [
  "What has Tushar built with RAG?",
  "What did he work on at Accenture?",
  "Which backend technologies does he know?",
];
