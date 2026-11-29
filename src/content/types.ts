import type { TechId } from "./technologies";

/**
 * draft     – has open questions or facts awaiting confirmation.
 * review    – content complete; waiting for the author's approval to publish.
 * published – approved. Only published projects appear in production builds.
 */
export type ContentStatus = "draft" | "review" | "published";

export const projectCategories = {
  architecture: "Architecture",
  modernization: "Modernization & performance",
  product: "Product & UX",
  "full-stack": "Full-stack",
  ai: "AI integration",
} as const;

export type ProjectCategory = keyof typeof projectCategories;

export type Domain = "Banking" | "Financial services" | "Mobility";

export interface Metric {
  value: string;
  label: string;
}

/** A public link to the live product (store listing or website). */
export interface ProjectLink {
  /** The product the link points to, e.g. "Itaú app". Links are grouped by it. */
  product: string;
  /** Where the link goes: "App Store", "Google Play" or a site's domain. */
  label: string;
  href: string;
  verified: boolean;
}

export interface Project {
  slug: string;
  title: string;
  /**
   * The client or product the work was for — never an employer or consultancy.
   * Write "for <client>", never "at <client>": no implied employment.
   */
  client?: string;
  /** One sentence. Used as the case study lede and meta description. */
  summary: string;
  /** The problem that needed solving, in one or two sentences. */
  challenge: string;
  /** What I personally did. */
  contribution: string;
  /** Outcome in one line, when known. */
  impact?: string;
  /** A single headline number, when there is a confirmed one. */
  highlight?: Metric;
  domain: Domain;
  categories: [ProjectCategory, ...ProjectCategory[]];
  role: string;
  /** Confirmed technologies only. Unknowns go into <Pending> in the MDX. */
  stack: TechId[];
  platforms?: string[];
  /** Public links to the live product. Unverified links render only in preview. */
  links?: ProjectLink[];
  /** Position on the home page. Omit to list only on /work. */
  featured?: number;
  status: ContentStatus;
}

export interface SiteDetail<T = string> {
  value: T;
  /** Unverified details are hidden from production builds. */
  verified: boolean;
}

export interface SocialLink {
  id: "linkedin" | "github" | "medium";
  label: string;
  href: string | null;
  verified: boolean;
}

export interface Article {
  /** The article's own title, exactly as published. */
  title: string;
  url: string;
  /** Language the article is written in. */
  lang: "en" | "pt-BR";
  /** Optional one-line summary — only from the author or the article itself. */
  summary?: string;
  topics: string[];
  verified: boolean;
}

/** A plain string is a confirmed statement; the object form awaits approval. */
export type PracticeItem = string | { text: string; verified: boolean };

/** A certification or course. No issue dates: they would hint at a timeline. */
export interface Credential {
  name: string;
  issuer: string;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  skills: TechId[];
  /** Concrete examples of how the skills were applied. */
  practice: PracticeItem[];
  /** Case studies that show this area in action. */
  projects: string[];
  /** Certifications and courses that back the area. */
  credentials?: Credential[];
  /** Areas whose practice list still needs input from the author. */
  needsInput?: string;
}
