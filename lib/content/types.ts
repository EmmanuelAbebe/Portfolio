// Content types shared by the website and the resume generator.
// Content files hold plain data only (no React), so the PDF renderer
// and tests can import them without pulling in UI code.

/** Focus areas used to tailor the resume (and filter projects later). */
export type Focus = "frontend" | "backend" | "data" | "ml" | "systems" | "devops";

export type ExternalLink = {
  label: string; // display text, e.g. "github.com/EmmanuelAbebe"
  url: string;
};

export type Education = {
  degree: string;
  school: string;
  year: number;
};

export type Experience = {
  title: string;
  org: string;
  location?: string;
  /** "YYYY-MM"; no end means current. */
  period: { start: string; end?: string };
  bullets: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  year: number;
};

export type Profile = {
  name: string;
  headline: string; // role target, e.g. "Junior Software Engineer"
  headlineTags: string[]; // short stack tags shown next to the headline
  description: string; // one sentence; also used for <meta> description
  summary: string;
  summaryBullets: string[];
  targetRoles: string;
  interests: string[]; // "What I want to work on"
  website: string;
  /** Shown on the resume PDF only; the website never renders it. */
  email?: string;
  links: {
    github: ExternalLink;
    linkedin: ExternalLink;
  };
  education: Education[];
  /** Resume only. Each is optional: an empty list hides the section. */
  location?: string;
  experience: Experience[];
  certifications: Certification[];
};

export type Skill = {
  label: string; // icon is looked up from the label (common/techIcons.ts)
  emphasis?: boolean; // core skills, highlighted on the site
  note?: string; // qualifier, e.g. "coursework"
  focus?: Focus[];
};

export type SkillGroup = {
  title: string;
  items: Skill[];
};

export type ProjectImage = {
  src: string; // path under public/, e.g. "/projects/chess/board.webp"
  alt: string;
  caption?: string;
};

export type ProjectVideo = {
  /** A YouTube link in any common form (watch?v=, youtu.be/, /embed/, /shorts/). */
  url: string;
  title: string;
  /** A stand-in until the real video exists; rendered as a labelled box, never embedded. */
  placeholder?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  status: "in-progress" | "complete";
  /** Month the project started, "YYYY-MM". No end means ongoing. */
  period: { start: string; end?: string };
  role: string;
  /** Set for group projects; ownership must be explicit. */
  team?: { size: number; contributions: string[] };
  /** Built with an AI pair programmer (Claude Code); disclosed on site and resume. */
  aiAssisted?: boolean;
  /** Shown on the home page; /projects lists everything. */
  featured?: boolean;
  focus: Focus[];
  stack: string[];
  highlights: string[]; // 2–4 bullets for the site, outcome-focused
  /** Shorter bullets for the one-page resume, most important first. */
  resumeBullets: string[];
  note?: string; // honest status, e.g. what the demo does/doesn't cover
  links: {
    demo?: string;
    repo?: string;
    download?: string; // installers, e.g. a GitHub Releases page
  };
  details?: {
    problem?: string;
    architecture?: string;
    decisions?: string[];
  };
  media?: {
    thumbnail?: ProjectImage;
    gallery?: ProjectImage[];
    video?: ProjectVideo;
  };
};
