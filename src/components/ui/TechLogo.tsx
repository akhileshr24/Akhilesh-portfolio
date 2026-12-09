import { Cpu, Database } from "lucide-react";

/**
 * Renders authentic brand SVG logos for core technologies (Python, FastAPI,
 * PostgreSQL, LangGraph) and crisp icons for conceptual stacks (RAG, LLMs).
 */
export function TechLogo({ name }: { name: string }) {
  switch (name) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6s-2.9-.3-2.9 4.2c0 4.5 2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.4S16.7 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s2.9.3 2.9-4.2c0-4.5-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v3.7S7.3 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );
    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path
            fill="#FFFFFF"
            d="M12.8 5.5 7.4 13h4.1l-.7 5.5L16.6 11h-4.1l.3-5.5z"
          />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#336791"
            d="M17.2 4.2c-1.5-.8-3.4-.6-5 .2-1.7-.8-3.7-1-5.3-.1C4.7 5.5 4 8.4 4.5 11.3c.5 2.8 2 5.4 4.1 6.3.7.3 1.5.3 2.1-.1.5.5 1.3.7 2 .5.9-.3 1.4-1.2 1.4-2.2v-1.2c1.1-.4 2.2-1.2 3-2.4 1.6-2.4 1.8-6.4.1-8z"
          />
          <circle cx="9.2" cy="8.5" r="0.9" fill="#FFFFFF" />
          <circle cx="14.5" cy="8.5" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "LangGraph":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" fill="#dca038" />
          <circle cx="18" cy="6.5" r="2.5" fill="#dca038" />
          <circle cx="18" cy="17.5" r="2.5" fill="#dca038" />
          <path
            stroke="#adb4c0"
            strokeWidth="1.8"
            fill="none"
            d="M8.3 10.9 15.7 7.6M8.3 13.1l7.4 3.3M18 9v6"
          />
        </svg>
      );
    case "RAG":
      return <Database className="h-3.5 w-3.5 shrink-0 text-[#dca038]" />;
    case "LLMs":
    default:
      return <Cpu className="h-3.5 w-3.5 shrink-0 text-[#dca038]" />;
  }
}
