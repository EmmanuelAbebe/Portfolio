import type { IconType } from "react-icons";
import {
  FaChess,
  FaChessKnight,
  FaCss3,
  FaDatabase,
  FaDocker,
  FaFlask,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaLinux,
  FaLock,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import {
  SiBlender,
  SiBootstrap,
  SiClaude,
  SiElectron,
  SiFastapi,
  SiGithubactions,
  SiGoogle,
  SiJavascript,
  SiJsonwebtokens,
  SiMediapipe,
  SiPostgresql,
  SiPrisma,
  SiPytorch,
  SiSqlalchemy,
  SiSqlite,
  SiStripe,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";
import { TbPlugConnected } from "react-icons/tb";

export type Tech = {
  /** Canonical name; also the prefix matched against labels. */
  name: string;
  Icon: IconType;
  /** Brand colour that overrides the default indigo / slate. */
  className?: string;
};

// One registry for skill pills and project stack pills.
// Tools without a brand icon (Stockfish, chess.js, Auth.js) get a generic one.
const TECH: Tech[] = [
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Java", Icon: FaJava },
  { name: "Python", Icon: FaPython },
  { name: "SQL", Icon: FaDatabase },
  { name: "HTML", Icon: FaHtml5 },
  { name: "CSS", Icon: FaCss3 },
  { name: "React", Icon: FaReact },
  { name: "Next.js", Icon: RiNextjsLine },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Bootstrap", Icon: SiBootstrap },
  { name: "Three.js", Icon: SiThreedotjs },
  { name: "Electron", Icon: SiElectron },
  { name: "Vite", Icon: SiVite },
  { name: "Node.js", Icon: FaNodeJs },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "Flask", Icon: FaFlask },
  { name: "Stripe", Icon: SiStripe },
  { name: "Zod", Icon: SiZod },
  { name: "WebSockets", Icon: TbPlugConnected },
  { name: "Auth.js", Icon: FaLock },
  { name: "Session auth", Icon: FaLock },
  { name: "JWT", Icon: SiJsonwebtokens },
  { name: "Google", Icon: SiGoogle },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Prisma", Icon: SiPrisma },
  { name: "SQLAlchemy", Icon: SiSqlalchemy },
  { name: "SQLite", Icon: SiSqlite },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "MediaPipe", Icon: SiMediapipe },
  { name: "Stockfish", Icon: FaChessKnight },
  { name: "chess.js", Icon: FaChess },
  { name: "Blender", Icon: SiBlender },
  { name: "Git", Icon: FaGitAlt },
  { name: "GitHub Actions", Icon: SiGithubactions },
  { name: "Linux", Icon: FaLinux },
  { name: "Docker", Icon: FaDocker },
  { name: "Vercel", Icon: SiVercel },
  // Claude's orange is reserved for crediting Claude.
  { name: "Claude", Icon: SiClaude, className: "text-claude" },
];

/**
 * Finds the tech a label refers to: "Python (polars, …)" → Python,
 * "Stripe API" → Stripe. The name must end at a word boundary, so
 * "Java" doesn't match "JavaScript" and "Git" doesn't match "GitHub Actions".
 */
export function findTech(label: string): Tech | undefined {
  return TECH.find(
    ({ name }) =>
      label === name ||
      (label.startsWith(name) && /[^A-Za-z0-9]/.test(label[name.length]))
  );
}
