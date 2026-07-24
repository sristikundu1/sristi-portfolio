import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function SelectedWork() {
  return (
    <Section
      eyebrow="Selected work"
      title="Products built around real user decisions."
      intro="Three projects that show how I approach product flows, technical boundaries, and dependable interface behavior."
    >
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} priority={index === 0} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
