import type { IconType } from "react-icons";
import {
  FaChess,
  FaChessKnight,
  FaDocker,
  FaLock,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import {
  SiBlender,
  SiBootstrap,
  SiGithubactions,
  SiGoogle,
  SiJsonwebtokens,
  SiMediapipe,
  SiPytorch,
  SiSqlite,
  SiClaude,
  SiElectron,
  SiFastapi,
  SiJavascript,
  SiPostgresql,
  SiPrisma,
  SiStripe,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";
import { TbPlugConnected } from "react-icons/tb";

// Matched against the start of a stack label, so "Python (polars, …)" still finds Python.
// Tools without a brand icon (Stockfish, chess.js, Auth.js) get a generic one.
const ICONS: [prefix: string, Icon: IconType][] = [
  ["Next.js", RiNextjsLine],
  ["TypeScript", SiTypescript],
  ["JavaScript", SiJavascript],
  ["PostgreSQL", SiPostgresql],
  ["Prisma", SiPrisma],
  ["Tailwind", SiTailwindcss],
  ["Stripe", SiStripe],
  ["Zod", SiZod],
  ["Auth.js", FaLock],
  ["Session auth", FaLock],
  ["Stockfish", FaChessKnight],
  ["chess.js", FaChess],
  ["Vercel", SiVercel],
  ["Python", FaPython],
  ["FastAPI", SiFastapi],
  ["Three.js", SiThreedotjs],
  ["Electron", SiElectron],
  ["Vite", SiVite],
  ["WebSockets", TbPlugConnected],
  ["Blender", SiBlender],
  ["Claude", SiClaude],
  ["React", FaReact],
  ["Bootstrap", SiBootstrap],
  ["MediaPipe", SiMediapipe],
  ["PyTorch", SiPytorch],
  ["SQLite", SiSqlite],
  ["JWT", SiJsonwebtokens],
  ["Google", SiGoogle],
  ["Docker", FaDocker],
  ["GitHub Actions", SiGithubactions],
];

export function techIcon(label: string): IconType | undefined {
  return ICONS.find(([prefix]) => label.startsWith(prefix))?.[1];
}
