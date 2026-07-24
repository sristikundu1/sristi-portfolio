import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    slug: "elysian-wardrobe",
    title: "ElysianWardrobe",
    eyebrow: "Commerce experience",
    summary:
      "A fashion-commerce platform for discovering products, understanding details, saving favourites, and managing a cart.",
    problem:
      "Fashion browsing becomes frustrating when discovery, product detail, and purchase intent are split across inconsistent flows.",
    solution:
      "A responsive experience that organizes discovery, detail, favourites, cart behavior, and inventory administration into clear journeys.",
    role: "Frontend and full-stack implementation",
    image: "/images/projects/elysian-wardrobe.png",
    imageAlt: "ElysianWardrobe fashion commerce interface",
    liveUrl: "https://elysian-wardrobe.web.app/",
    githubUrls: [
      {
        label: "Client repository",
        href: "https://github.com/sristikundu1/Fashion-Brand-Website",
      },
      {
        label: "Server repository",
        href: "https://github.com/sristikundu1/Fashion-Brand-Website-Server-Site",
      },
    ],
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Firebase"],
    capabilities: ["Product discovery", "Authentication", "Cart state", "Admin workflows"],
    accent: "indigo",
    sections: [
      {
        title: "Research",
        body: "The product model prioritizes the decisions customers make most often: finding an item, checking its details, preserving intent, and moving confidently toward a cart.",
        bullets: [
          "Keep product information scannable",
          "Separate customer and administrative actions",
          "Treat favourites and cart state as distinct intentions",
        ],
      },
      {
        title: "Architecture",
        body: "The client separates product discovery, detail, account, and administration concerns while the server owns persistence and protected operations.",
        bullets: ["React interface", "API service boundary", "MongoDB persistence", "Firebase identity"],
      },
      {
        title: "Challenges & tradeoffs",
        body: "The central challenge is keeping shared product state understandable across browsing, favourites, cart updates, and administrative changes. The implementation favours explicit flows over dense controls.",
      },
      {
        title: "Accessibility",
        body: "The product requires semantic controls, visible focus, descriptive imagery, non-colour state indicators, and touch-friendly actions.",
      },
      {
        title: "Performance",
        body: "Product imagery is the dominant media cost. Responsive images, stable aspect ratios, and below-the-fold loading provide the strongest optimisation opportunities.",
      },
      {
        title: "Security",
        body: "Identity and permission checks belong in the service layer; hiding an administrative control in the interface is not authorization.",
      },
      {
        title: "Future improvements",
        body: "Add stronger search, explicit inventory states, structured checkout validation, and measured task-completion testing.",
      },
    ],
  },
  {
    slug: "dream-catalyst",
    title: "DreamCatalyst",
    eyebrow: "Recruitment platform",
    summary:
      "A job marketplace where employers publish opportunities and candidates apply through deadline-aware, role-aware workflows.",
    problem:
      "Job portals must prevent invalid applications while keeping opportunity discovery and application status understandable.",
    solution:
      "A role-aware experience with publishing, browsing, application, and deadline rules surfaced at the point of action.",
    role: "Frontend and application-flow implementation",
    image: "/images/projects/dream-catalyst.png",
    imageAlt: "DreamCatalyst job portal interface",
    githubUrls: [],
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    capabilities: ["Role-aware UI", "Deadline validation", "Job publishing", "Application flow"],
    accent: "coral",
    sections: [
      {
        title: "Research",
        body: "The core journey was mapped around two distinct actors—publishers and applicants—and the points where their permissions and goals differ.",
      },
      {
        title: "Architecture",
        body: "Job records, application records, ownership, and deadlines form separate domain concerns. The interface reflects those boundaries rather than presenting every action to every user.",
        bullets: ["Job catalogue", "Ownership rules", "Deadline validation", "Application records"],
      },
      {
        title: "Challenges & tradeoffs",
        body: "A user must not apply to their own listing or after its deadline. The interface explains these rules early, while the server remains responsible for enforcing them.",
      },
      {
        title: "Accessibility",
        body: "Eligibility and deadline states require text explanations, not colour alone. Forms need persistent labels, associated errors, and predictable focus after submission.",
      },
      {
        title: "Performance",
        body: "The listing experience benefits from server-side filtering, bounded result sets, lightweight cards, and avoiding full-page client hydration for static information.",
      },
      {
        title: "Security",
        body: "Ownership checks, authenticated mutations, validated inputs, and server-derived deadlines prevent client-side rule bypass.",
      },
      {
        title: "Future improvements",
        body: "Add saved searches, application status history, employer moderation, and outcome analytics before expanding visual complexity.",
      },
    ],
  },
  {
    slug: "aura-feast-forge",
    title: "AuraFeastForge",
    eyebrow: "Service management",
    summary:
      "A hostel meal-management product connecting meal discovery, member requests, administrative publishing, and membership payments.",
    problem:
      "Residents and administrators need a shared, reliable view of meals, requests, membership access, and payment-dependent actions.",
    solution:
      "A focused service workflow that separates member actions from administrative operations and makes access state visible.",
    role: "Frontend and full-stack implementation",
    image: "/images/projects/aura-feast-forge.png",
    imageAlt: "AuraFeastForge hostel meal management interface",
    githubUrls: [],
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Payments"],
    capabilities: ["Membership state", "Meal requests", "Admin tools", "Payment workflow"],
    accent: "teal",
    sections: [
      {
        title: "Research",
        body: "The system is organized around recurring resident tasks and higher-risk administrative actions, with membership state determining access to selected flows.",
      },
      {
        title: "Architecture",
        body: "Meal inventory, requests, membership, payment state, and permissions are modeled as distinct responsibilities connected through authenticated workflows.",
        bullets: ["Meal catalogue", "Request lifecycle", "Membership access", "Payment state"],
      },
      {
        title: "Challenges & tradeoffs",
        body: "Payment and membership introduce state transitions that must remain consistent. Clear pending, successful, and failed states are more valuable than decorative dashboard density.",
      },
      {
        title: "Accessibility",
        body: "Meal cards, availability, membership status, and payment feedback must remain understandable with keyboard navigation, zoom, and assistive technology.",
      },
      {
        title: "Performance",
        body: "The main opportunities are cached catalogue reads, progressive image loading, scoped client state, and avoiding repeated membership requests.",
      },
      {
        title: "Security",
        body: "Payment results require server-side verification. Administrative mutations require authenticated authorization and validated request bodies.",
      },
      {
        title: "Future improvements",
        body: "Add request history, dietary metadata, operational reporting, and reconciliation tooling with validated real-world requirements.",
      },
    ],
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
