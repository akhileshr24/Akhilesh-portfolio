export interface Bio {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  featuredStack: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  displayValue: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  unit?: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface ProjectMetric {
  id: string;
  label: string;
  value: string;
  context?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  problemStatement?: string;
  keyFeatures?: ProjectFeature[];
  evaluationSummary?: string;
  engineeringHighlights?: string;
  repoUrl: string;
  techStack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  role: string;
  venue: string;
  location: string;
  date: string;
  url: string;
  publisherLabel: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  date: string;
}

export interface ResumeData {
  bio: Bio;
  links: SocialLink[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  certifications: CertificationItem[];
}

export const resumeData: ResumeData = {
  bio: {
    name: "Akhilesh R",
    title: "Building intelligent systems. Engineering reliable backends.",
    summary:
      "I'm an AI Engineer and Python Backend Developer focused on Generative AI, Agentic AI, RAG architectures, and production-oriented backend systems.",
    location: "Chennai, India",
    email: "akhileshr1004@gmail.com",
    phone: "+91 8590140226",
    featuredStack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "RAG",
      "LLMs",
      "PostgreSQL",
    ],
  },
  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/akhilesh-r-a4aa86294",
      displayValue: "linkedin.com/in/akhilesh-r-a4aa86294",
    },
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/akhileshr24",
      displayValue: "github.com/akhileshr24",
    },
    {
      id: "email",
      label: "Email",
      url: "mailto:akhileshr1004@gmail.com",
      displayValue: "akhileshr1004@gmail.com",
    },
    {
      id: "phone",
      label: "Phone",
      url: "tel:+918590140226",
      displayValue: "+91 8590140226",
    },
  ],
  skills: [
    {
      id: "programming",
      category: "Programming",
      skills: ["Python", "SQL", "TypeScript"],
    },
    {
      id: "backend",
      category: "Backend",
      skills: ["FastAPI", "REST APIs", "SQLAlchemy", "SQLite"],
    },
    {
      id: "llm-and-agents",
      category: "LLM and Agents",
      skills: [
        "LangGraph",
        "Groq API",
        "LLM Integration",
        "Prompt Engineering",
        "Structured Outputs",
      ],
    },
    {
      id: "rag-and-retrieval",
      category: "RAG and Retrieval",
      skills: [
        "Pinecone",
        "ChromaDB",
        "FastEmbed",
        "BM25",
        "Hybrid Search",
        "RRF",
        "FlashRank",
      ],
    },
    {
      id: "evaluation-and-testing",
      category: "Evaluation and Testing",
      skills: [
        "RAGAS",
        "Pytest",
        "Hit Rate@K",
        "MRR",
        "Faithfulness",
        "Context Recall",
      ],
    },
    {
      id: "frontend",
      category: "Frontend",
      skills: ["React", "Tailwind CSS"],
    },
    {
      id: "tools",
      category: "Tools",
      skills: ["Git", "GitHub", "Docker"],
    },
    {
      id: "ai-coding-assistants",
      category: "AI Coding Assistants",
      skills: ["Claude Code", "OpenCode", "Google Antigravity"],
    },
  ],
  experience: [
    {
      id: "hpcl-it-intern",
      role: "IT Intern",
      company: "Hindustan Petroleum Corporation Limited (HPCL)",
      unit: "Chennai Retail RO",
      location: "Chennai, India",
      period: "Aug 2026 – Present",
      startDate: "Aug 2026",
      endDate: "Present",
      highlights: [
        "Prepared and transformed regional sales datasets using Excel for structured reporting and analysis.",
        "Supported field-level IT operations through dealer coordination, customer communication, and troubleshooting assistance.",
        "Built a Python-based sales analytics dashboard using Pandas and Streamlit, featuring 6–8 interactive views for regional sales analysis and visualization.",
      ],
    },
  ],
  projects: [
    {
      id: "intelligent-it-support",
      title: "Intelligent IT Support",
      subtitle: "Multi-Department Agentic AI Support Assistant",
      summary:
        "An AI-powered internal IT support assistant designed to reduce repetitive support workloads by answering employee queries using department-specific knowledge bases. Built with LangGraph to manage query clarification, retrieval quality evaluation, query rewriting, and automated ticket creation.",
      problemStatement:
        "Employees frequently depend on support teams for repetitive questions about internal policies and procedures. This creates unnecessary support workload and makes information retrieval less efficient.",
      keyFeatures: [
        {
          title: "Multi-Department Knowledge Bases",
          description:
            "Isolated Pinecone namespaces for IT, HR, Finance, and Legal.",
        },
        {
          title: "Agentic Workflow",
          description:
            "LangGraph orchestration for query clarification, relevance grading, and up to two query-rewriting retries.",
        },
        {
          title: "Intelligent Retrieval",
          description:
            "Context-aware document retrieval using FastEmbed and Pinecone.",
        },
        {
          title: "Automated Ticket Creation",
          description:
            "SQLite-based ticket creation when support escalation is required.",
        },
        {
          title: "Web Search Fallback",
          description:
            "Tavily integration restricted to the IT department.",
        },
        {
          title: "REST & Streaming APIs",
          description:
            "FastAPI REST and Server-Sent Events (SSE) endpoints.",
        },
        {
          title: "Admin Dashboard",
          description:
            "React and TypeScript interface for employee support, knowledge-base administration, and ticket management.",
        },
      ],
      engineeringHighlights:
        "Agentic workflow orchestration, department-level knowledge isolation, retrieval evaluation, automated ticket management, streaming APIs, and backend testing.",
      repoUrl: "https://github.com/akhileshr24/intelligent-it-support",
      techStack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "Pinecone",
        "FastEmbed",
        "Groq",
        "React",
        "TypeScript",
        "SQLite",
        "Tavily",
      ],
      highlights: [
        "Isolated Pinecone namespaces for IT, HR, Finance, and Legal.",
        "LangGraph orchestration for query clarification, relevance grading, and up to two query-rewriting retries.",
        "FastAPI REST/SSE endpoints, SQLite ticket creation, Tavily IT fallback, and a React/TypeScript admin dashboard.",
      ],
      metrics: [
        {
          id: "hit-rate-at-4",
          label: "Hit Rate@4",
          value: "98.33%",
          context: "60 verified questions",
        },
        {
          id: "mrr",
          label: "MRR",
          value: "93.33%",
          context: "60 verified questions",
        },
        {
          id: "recall-at-4",
          label: "Recall@4",
          value: "85.56%",
          context: "60 verified questions",
        },
        {
          id: "faithfulness",
          label: "Faithfulness",
          value: "93.65%",
          context: "RAGAS on 54 QA pairs",
        },
        {
          id: "context-recall",
          label: "Context Recall",
          value: "97.22%",
          context: "RAGAS on 54 QA pairs",
        },
        {
          id: "backend-tests",
          label: "Backend Tests",
          value: "44 passed",
          context: "Automated test suite",
        },
      ],
    },
    {
      id: "hybrid-rag-system",
      title: "Hybrid RAG System",
      subtitle: "Grounded Citations & Retrieval Benchmark",
      summary:
        "A document-grounded Retrieval-Augmented Generation system that processes PDF and Markdown documents and generates answers with inline source citations. Combines dense vector search, sparse BM25 retrieval, Reciprocal Rank Fusion, and FlashRank reranking to improve retrieval relevance and answer quality.",
      problemStatement:
        "Traditional retrieval approaches can miss relevant information when queries contain exact keywords or require semantic understanding. This project explores combining multiple retrieval strategies and evaluating their effectiveness.",
      keyFeatures: [
        {
          title: "Document Ingestion",
          description:
            "PDF and Markdown processing with incremental SHA-256 change detection.",
        },
        {
          title: "Metadata Management",
          description: "Page-level metadata for document traceability.",
        },
        {
          title: "Hybrid Retrieval",
          description: "Dense vector search and sparse BM25 retrieval.",
        },
        {
          title: "Reciprocal Rank Fusion",
          description:
            "Combines results from multiple retrieval strategies.",
        },
        {
          title: "Cross-Encoder Reranking",
          description:
            "FlashRank reranking to improve retrieved document relevance.",
        },
        {
          title: "Query Rewriting",
          description:
            "Multi-turn query rewriting for contextual retrieval.",
        },
        {
          title: "Confidence-Based Abstention",
          description:
            "Avoids generating unsupported answers when evidence is insufficient.",
        },
        {
          title: "Grounded Citations",
          description: "Inline source citations in generated responses.",
        },
        {
          title: "Interactive Interface",
          description:
            "Chainlit UI with live uploads, retrieval-mode selection, Top-K controls, and retrieved-chunk visibility.",
        },
        {
          title: "Performance Monitoring",
          description:
            "Displays BM25, dense retrieval, reranking, and total latency per query.",
        },
      ],
      evaluationSummary:
        "Benchmarked against 45 questions covering conceptual queries, exact-keyword queries, and unanswerable questions.",
      engineeringHighlights:
        "Hybrid information retrieval, document processing, source traceability, reranking, confidence-based answer generation, and quantitative RAG evaluation.",
      repoUrl: "https://github.com/akhileshr24/Hybrid-RAG-Benchmark",
      techStack: [
        "Python",
        "ChromaDB",
        "FastEmbed",
        "BM25",
        "RRF",
        "FlashRank",
        "Groq",
        "RAGAS",
        "Chainlit",
      ],
      highlights: [
        "PDF and Markdown processing with incremental SHA-256 change detection and page-level metadata.",
        "Dense vector search + sparse BM25 combined via Reciprocal Rank Fusion and FlashRank cross-encoder reranking.",
        "Chainlit UI with live uploads, Top-K controls, inline citations, confidence abstention, and per-stage latency tracking.",
      ],
      metrics: [
        {
          id: "hit-rate-at-4",
          label: "Hit Rate@4",
          value: "1.000",
          context: "45-question benchmark",
        },
        {
          id: "mrr",
          label: "MRR",
          value: "0.917",
          context: "45-question benchmark",
        },
        {
          id: "faithfulness",
          label: "Faithfulness",
          value: "1.000",
          context: "45-question benchmark",
        },
        {
          id: "answer-relevancy",
          label: "Answer Relevancy",
          value: "0.942",
          context: "45-question benchmark",
        },
      ],
    },
  ],
  education: [
    {
      id: "kcg-be-cse",
      degree: "B.E. in Computer Science and Engineering",
      institution: "KCG College of Technology",
      period: "2022 – 2026",
      cgpa: "7.4/10",
    },
  ],
  publications: [
    {
      id: "kepchain-blockchain-voting",
      title:
        "KEPChain-Enabled Blockchain Voting System for Secure Educational and Organizational Elections",
      role: "Co-author",
      venue:
        "International Conference on Connected Intelligence for Industrial Applications (CI2A 2026)",
      location: "Akal University, India",
      date: "April 2026",
      url: "https://ieeexplore.ieee.org/document/11577061",
      publisherLabel: "IEEE Xplore",
    },
  ],
  certifications: [
    {
      id: "google-cloud-simplilearn-genai",
      title: "Generative AI",
      issuer: "Google Cloud / Simplilearn",
      date: "October 2025",
    },
    {
      id: "google-education-ai-implementation",
      title: "Google for Education AI Implementation Program",
      date: "2026",
    },
  ],
};

export const resume = resumeData;
export default resumeData;
