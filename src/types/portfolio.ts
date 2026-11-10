export type ExternalUrl = `https://${string}`;

export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A short excerpt copied from a real file, shown in place of a screenshot. */
export interface ProjectSnippet {
  /** Repository path the excerpt was taken from. */
  file: string;
  language: "jsx" | "ts" | "tsx";
  code: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  /** The author's own part of the project, shown on the card. */
  role?: string;
  technologies: readonly string[];
  githubUrl?: ExternalUrl;
  liveUrl?: ExternalUrl;
  image?: PortfolioImage;
  snippet?: ProjectSnippet;
  featured: boolean;
  status: "content-pending" | "published";
  visual: "music" | "captions" | "portfolio" | "safety";
  caseStudy?: { href: string; label: string };
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  /** ISO month (YYYY-MM) when known; null means unpublished. */
  startDate: string | null;
  /** null with a known startDate means present. */
  endDate: string | null;
  description: string;
  technologies: readonly string[];
  highlights: readonly string[];
  emphasis?: "featured" | "compact";
  impact?: {
    value: string;
    label: string;
    context: string;
    /** Where the counter starts, for values such as "1 → 7" that begin above zero. */
    countFrom?: number;
    /** Seconds for the count-up. Defaults to 1.6. */
    countDuration?: number;
    /** Listed in the order they were added, revealed as the count reaches each one. */
    languages?: readonly string[];
  };
  status: "placeholder" | "published";
}

export interface SocialProfile {
  id: "github" | "linkedin";
  label: string;
  url: ExternalUrl | null;
}
