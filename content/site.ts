import type { NavigationItem } from "@/types/site";

export const siteConfig = {
  name: "Sristi Kundu",
  title: "Frontend Developer",
  description:
    "Frontend-focused software engineer creating accessible, responsive, and dependable digital products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sristikundu.dev",
  email: "sristikundu2468@gmail.com",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/sristikundu1",
  linkedin: "https://www.linkedin.com/in/sristi-kundu-914995262/",
  legacyResume:
    "https://sristi-portfolio.surge.sh/assets/Sristi_Kundu_Resume_Frontend_Developer-46zXCYnX.pdf",
} as const;

export const navigation: readonly NavigationItem[] = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
];
