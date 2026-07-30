export const professionalExperiences = [
  {
    role: "Frontend Developer",
    organization: "Softvence Agency",
    employmentType: "Full-time",
    period: "16 Apr 2024 - Present",
    startYear: "2024",
    location: "Ambon Complex, Mohakhali, Dhaka, Bangladesh",
    industry: "Information & Communication",
    website: "https://softvence.agency",
    email: "hello@softvence.agency",
    description:
      "A digital agency focused on web design and development, bringing design, engineering and strategy together.",
    technologies: ["Shopify", "Liquid", "HTML5", "CSS3", "JavaScript", "Figma", "Git", "GitHub"],
    responsibilities: [
      "Develop and customize responsive Shopify websites for usability, performance and stability.",
      "Translate UI/UX direction into pixel-accurate, production-ready interfaces.",
      "Build reusable Shopify sections, templates and components with Liquid, HTML, CSS and JavaScript.",
      "Implement frontend features from business requirements and cross-functional feedback.",
      "Maintain clean, scalable code through Git workflows and code reviews.",
    ],
    achievements: [
      "Improved website quality through responsive, accessibility and performance optimization.",
      "Resolved frontend defects and interface inconsistencies across production storefronts.",
    ],
    accent: "violet",
    mark: "S",
  },
  {
    role: "Full Stack Engineer Intern",
    organization: "ANTT Robotics Ltd.",
    employmentType: "Internship",
    period: "01 Mar 2024 - 30 Apr 2024",
    startYear: "2024",
    location: "L-4, GHA-75/A, Moddho Badda, Gulshan-1, Dhaka 1212, Bangladesh",
    industry: "Information & Communication",
    website: "http://www.anttrobotics.com",
    description: null,
    technologies: ["React", "Node.js", "AWS", "Firebase", "Git"],
    responsibilities: [
      "Built responsive frontend interfaces with React.js.",
      "Developed backend APIs and application services with Node.js.",
      "Collaborated with cross-functional teams to design and implement new features.",
      "Debugged, tested and reported software issues throughout feature delivery.",
    ],
    achievements: [
      "Deployed and hosted applications on AWS EC2.",
      "Integrated Firebase Cloud Messaging for push notifications.",
      "Contributed to feature development and deployment workflows.",
    ],
    accent: "cyan",
    mark: "AR",
  },
] as const;

export type ProfessionalExperience = (typeof professionalExperiences)[number];
