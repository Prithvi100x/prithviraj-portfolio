import paths from "@/content/brands.json";
import {
  Binary,
  Layers3,
  Box,
  Waves,
  Activity,
  Mouse,
  Database,
  Workflow,
  Bot,
  ClipboardCheck,
  Network,
  ScanText,
  Braces,
  CircuitBoard,
  GitBranch,
  Terminal,
  Search,
  FileText,
  Stethoscope,
  FlaskConical,
} from "lucide-react";
const symbols: Record<string, typeof Binary> = {
  "LLM agents": Bot,
  Evals: ClipboardCheck,
  SQL: Database,
  RAG: Network,
  "REST APIs": Workflow,
  OCR: ScanText,
  asyncio: GitBranch,
  NLP: Braces,
  mypy: ClipboardCheck,
  "TF-IDF": Binary,
  SQLAlchemy: Database,
  Typer: Terminal,
  "Cosine similarity": Network,
  "React Three Fiber": Layers3,
  "Three.js": Box,
  Motion: Waves,
  GSAP: Activity,
  Lenis: Mouse,
  "gap-coach": Search,
  "pan-card-extractor": FileText,
  pablo: Terminal,
  "agents-doc": Stethoscope,
  chemaxis: FlaskConical,
};
export function Mark({ name, size = 17 }: { name: string; size?: number }) {
  const path: string | undefined = (paths as Record<string, string>)[name];
  const SymbolIcon = symbols[name] ?? CircuitBoard;
  return path ? (
    <svg
      aria-hidden="true"
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  ) : (
    <SymbolIcon className="mark" aria-hidden="true" size={size} />
  );
}
