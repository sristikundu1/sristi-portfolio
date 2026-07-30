import type { IconType } from "react-icons";
import { BarChart3 } from "lucide-react";
import {
  SiExpress,
  SiFirebase,
  SiGooglegemini,
  SiMongodb,
  SiReact,
  SiReactquery,
  SiSocketdotio,
  SiStripe,
} from "react-icons/si";

const projectIcons: Record<string, { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61dafb" },
  Express: { icon: SiExpress, color: "currentColor" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
  Stripe: { icon: SiStripe, color: "#635bff" },
  "Socket.IO": { icon: SiSocketdotio, color: "currentColor" },
  Gemini: { icon: SiGooglegemini, color: "#8e75ff" },
  "TanStack Query": { icon: SiReactquery, color: "#ff4154" },
  Recharts: { icon: BarChart3, color: "#22b5bf" },
};

export function ProjectTechIcon({ name }: { name: string }) {
  const technology = projectIcons[name];
  if (!technology) return null;
  const Icon = technology.icon;

  return (
    <li style={{ "--project-tech-color": technology.color } as React.CSSProperties}>
      <Icon aria-hidden="true" />
      <span>{name}</span>
    </li>
  );
}
