export type ProjectSection = {
  title: string;
  body: string;
  bullets?: readonly string[];
};

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrls: readonly { label: string; href: string }[];
  technologies: readonly string[];
  capabilities: readonly string[];
  sections: readonly ProjectSection[];
  accent: "indigo" | "coral" | "teal";
};
