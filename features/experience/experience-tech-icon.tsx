import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiCss,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiShopify,
} from "react-icons/si";
import { Braces } from "lucide-react";

const experienceIcons: Record<string, { icon: IconType; color: string }> = {
  Shopify: { icon: SiShopify, color: "#7ab55c" },
  Liquid: { icon: Braces, color: "#67a6c4" },
  HTML5: { icon: SiHtml5, color: "#e34f26" },
  CSS3: { icon: SiCss, color: "#663399" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  Figma: { icon: SiFigma, color: "#f24e1e" },
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub, color: "currentColor" },
  React: { icon: SiReact, color: "#61dafb" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  AWS: { icon: FaAws, color: "#ff9900" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
};

export function ExperienceTechIcon({ name }: { name: string }) {
  const technology = experienceIcons[name];
  if (!technology) return null;
  const Icon = technology.icon;

  return (
    <li style={{ "--experience-tech": technology.color } as React.CSSProperties}>
      <span><Icon aria-hidden="true" /></span>
      <small>{name}</small>
    </li>
  );
}
