import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    slug: "homebite",
    title: "HomeBite",
    label: "Local food marketplace",
    description:
      "A multi-role marketplace connecting home chefs with customers through ordering, payments, live tracking, and AI-assisted discovery.",
    problem:
      "Home chefs need a practical way to reach nearby customers, while customers need a trusted flow for discovering and ordering home-cooked meals.",
    solution:
      "A role-based marketplace unifying meal discovery, chef operations, checkout, order tracking, communication, and administration.",
    role: "Full-stack developer",
    liveUrl: "https://homebite-15925.web.app/",
    githubUrl: "https://github.com/sristikundu1/HomeBite",
    technologies: ["React", "Express", "MongoDB", "Firebase", "Stripe", "Socket.IO", "Gemini"],
    highlights: ["Three role-specific workspaces", "Real-time chat and order tracking", "Stripe checkout and AI food assistant"],
    architecture: ["React interface", "Express API", "MongoDB", "Firebase · Stripe · Socket.IO · Gemini"],
    decisions: [
      {
        title: "Role-aware product flows",
        body: "Customer, chef, and administrator capabilities are separated into focused workspaces backed by protected routes and API authorization.",
      },
      {
        title: "Live operational feedback",
        body: "Socket.IO supports chat, notifications, and order-status updates without requiring customers or chefs to refresh the interface.",
      },
      {
        title: "External services at clear boundaries",
        body: "Firebase owns identity, Stripe owns payment processing, and Gemini powers food assistance while the application API coordinates product state.",
      },
    ],
    accent: "amber",
  },
  {
    slug: "leaforia",
    title: "Leaforia",
    label: "Plant commerce and care",
    description:
      "A plant store combining product discovery and purchasing with care articles, customer accounts, inventory workflows, and analytics.",
    problem:
      "Plant buyers need more than a catalogue: they need reliable care information and a clear way to manage purchases after checkout.",
    solution:
      "A combined commerce and content experience with customer tools, publishing workflows, inventory control, and order administration.",
    role: "Full-stack developer",
    liveUrl: "https://leaforia-2c27a.web.app/",
    githubUrl: "https://github.com/sristikundu1/Leaforia",
    technologies: ["React", "Express", "MongoDB", "Firebase", "Stripe", "Recharts"],
    highlights: ["Commerce and care-content workflows", "Customer and administrator experiences", "Inventory, orders, and analytics"],
    architecture: ["React interface", "Express API", "MongoDB", "Firebase · Stripe"],
    decisions: [
      {
        title: "Commerce meets useful content",
        body: "Plant care articles and discussions sit alongside product discovery so customers can make informed purchase and ownership decisions.",
      },
      {
        title: "Consistent saved state",
        body: "Wishlist changes are synchronized across the interface while account and purchase history remain tied to authenticated users.",
      },
      {
        title: "Protected administration",
        body: "Inventory, order, article, user, and analytics tools are separated from customer flows with client and server role checks.",
      },
    ],
    accent: "green",
  },
  {
    slug: "knoa",
    title: "Knoa",
    label: "AI learning platform",
    description:
      "A role-based education platform for discovering courses, managing instruction, approving enrollments, and receiving AI learning support.",
    problem:
      "Students, mentors, and administrators require different tools, but their course, enrollment, payment, and support workflows must stay connected.",
    solution:
      "A unified platform with dedicated role experiences, verified access, enrollment workflows, payments, and a context-aware learning assistant.",
    role: "Full-stack developer",
    liveUrl: "https://knoa-d9d9c.web.app/",
    githubUrl: "https://github.com/sristikundu1/knoa",
    technologies: ["React", "TanStack Query", "Express", "MongoDB", "Firebase", "Stripe", "Gemini"],
    highlights: ["Student, mentor, and administrator roles", "Course and enrollment lifecycle", "Gemini-powered learning assistant"],
    architecture: ["React interface", "Express API", "MongoDB", "Firebase · Stripe · Gemini"],
    decisions: [
      {
        title: "Permissions at both boundaries",
        body: "The interface adapts by role, while Firebase token verification and backend authorization protect restricted operations.",
      },
      {
        title: "Explicit enrollment states",
        body: "Payment and enrollment move through visible pending and approved states so students and administrators share the same operational picture.",
      },
      {
        title: "Platform-aware AI support",
        body: "The Gemini assistant uses a defined system prompt, platform knowledge, conversation history, and retry behavior rather than acting as a generic chatbot.",
      },
    ],
    accent: "violet",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
