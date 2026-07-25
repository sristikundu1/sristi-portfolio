import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/layout/section";
import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function SelectedWork() {
  return (
    <Section id="work" eyebrow="Selected work" title="Projects with real product depth.">
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
