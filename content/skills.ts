import type { IconType } from "react-icons";
import { BsOpenai } from "react-icons/bs";
import {
  SiAxios,
  SiCss,
  SiExpress,
  SiFastify,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiClaude,
  SiCursor,
  SiGoogle,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type SkillItem = {
  name: string;
  icon: IconType;
  color: string;
};

export type SkillCategory = {
  title: "Frontend" | "Backend" | "Database" | "Tools" | "AI";
  eyebrow: string;
  description: string;
  accent: string;
  skills: readonly SkillItem[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    title: "Frontend",
    eyebrow: "The craft",
    description: "Interfaces engineered for clarity, speed and expressive interaction.",
    accent: "violet",
    skills: [
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764abc" },
      { name: "TanStack Query", icon: SiReactquery, color: "#ff4154" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "HTML", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS", icon: SiCss, color: "#663399" },
    ],
  },
  {
    title: "Backend",
    eyebrow: "Under the hood",
    description: "Pragmatic services, APIs and integrations that keep products dependable.",
    accent: "cyan",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Express", icon: SiExpress, color: "currentColor" },
      { name: "Fastify", icon: SiFastify, color: "currentColor" },
      { name: "REST APIs", icon: SiNodedotjs, color: "#22c55e" },
      { name: "Axios", icon: SiAxios, color: "#5a29e4" },
      { name: "Socket.IO", icon: SiSocketdotio, color: "currentColor" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#d63aff" },
      { name: "Stripe", icon: SiStripe, color: "#635bff" },
    ],
  },
  {
    title: "Database",
    eyebrow: "Data layer",
    description: "Flexible data models selected around the product, not a trend.",
    accent: "green",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
    ],
  },
  {
    title: "Tools",
    eyebrow: "Delivery",
    description: "A focused workflow from first frame to production release.",
    accent: "coral",
    skills: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "Vercel", icon: SiVercel, color: "currentColor" },
      { name: "Figma", icon: SiFigma, color: "#f24e1e" },
    ],
  },
  {
    title: "AI",
    eyebrow: "Intelligence",
    description: "Applied thoughtfully to make digital products more useful.",
    accent: "pink",
    skills: [
      { name: "Gemini", icon: SiGooglegemini, color: "#8e75ff" },
      { name: "Codex", icon: BsOpenai, color: "#10a37f" },
      { name: "Antigravity", icon: SiGoogle, color: "#4285f4" },
      { name: "Claude", icon: SiClaude, color: "#d97757" },
      { name: "Cursor", icon: SiCursor, color: "currentColor" },
    ],
  },
] as const;
