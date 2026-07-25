import {
  Atom,
  Bot,
  Braces,
  Cloud,
  CodeXml,
  CreditCard,
  Database,
  Flame,
  GitBranch,
  Palette,
  Server,
  Shapes,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  React: Atom,
  "Next.js": Shapes,
  TypeScript: Braces,
  JavaScript: CodeXml,
  HTML: CodeXml,
  CSS: Palette,
  "Tailwind CSS": Palette,
  "TanStack Query": Cloud,
  Axios: Cloud,
  "REST APIs": Cloud,
  "Node.js": Server,
  Express: Server,
  Fastify: Server,
  MongoDB: Database,
  PostgreSQL: Database,
  MySQL: Database,
  Firebase: Flame,
  JWT: Braces,
  Stripe: CreditCard,
  Gemini: Bot,
  Git: GitBranch,
  GitHub: GitBranch,
  Vercel: Shapes,
  Figma: Shapes,
  "Socket.IO": Cloud,
  Recharts: Shapes,
};

export function TechIcon({ name, compact = false }: { name: string; compact?: boolean }) {
  const Icon = icons[name] ?? CodeXml;
  return (
    <span className={compact ? "tech-icon tech-icon-compact" : "tech-icon"} title={name}>
      <Icon aria-hidden="true" />
      <span className="sr-only">{name}</span>
    </span>
  );
}
