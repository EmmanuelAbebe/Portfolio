import type { IconType } from "react-icons";
import {
  FaReact,
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaFlask,
  FaLinux,
  FaDatabase,
} from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import {
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiPrisma,
  SiSqlalchemy,
  SiFastapi,
  SiTailwindcss,
  SiVercel,
  SiStripe,
  SiClaude,
} from "react-icons/si";
import type { SkillIcon } from "@/lib/content/types";

// Record<> makes adding a SkillIcon without an icon a type error.
export const skillIcons: Record<SkillIcon, IconType> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: FaPython,
  sql: FaDatabase,
  java: FaJava,
  react: FaReact,
  nextjs: RiNextjsLine,
  tailwind: SiTailwindcss,
  html: FaHtml5,
  css: FaCss3,
  node: FaNodeJs,
  fastapi: SiFastapi,
  flask: FaFlask,
  stripe: SiStripe,
  postgres: SiPostgresql,
  prisma: SiPrisma,
  sqlalchemy: SiSqlalchemy,
  git: FaGitAlt,
  linux: FaLinux,
  docker: FaDocker,
  vercel: SiVercel,
  claude: SiClaude,
};

// Brand colours that override the default indigo/slate. Claude's orange is
// reserved for crediting Claude; everything else stays indigo / slate.
export const skillIconClass: Partial<Record<SkillIcon, string>> = {
  claude: "text-claude",
};
