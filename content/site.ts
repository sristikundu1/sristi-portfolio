import type { NavigationItem } from "@/types/site";

export const siteConfig = {
  name: "Sristi Kundu",
  title: "Frontend Developer",
  description:
    "Frontend developer building role-based products with React, Next.js, TypeScript, payments, and AI.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sristikundu.dev",
  email: "sristikundu2468@gmail.com",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/sristikundu1",
  linkedin: "https://www.linkedin.com/in/sristi-kundu-914995262/",
  resume:
    "https://sristi-portfolio.surge.sh/assets/Sristi_Kundu_Resume_Frontend_Developer-46zXCYnX.pdf",
} as const;

export const navigation: readonly NavigationItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];
