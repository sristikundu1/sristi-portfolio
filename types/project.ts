export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectDecision = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  label: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  liveUrl: string;
  githubUrl: string;
  technologies: readonly string[];
  highlights: readonly string[];
  architecture: readonly string[];
  decisions: readonly ProjectDecision[];
  accent: "amber" | "green" | "violet";
};
