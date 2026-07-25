import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/types/project";
import { TechIcon } from "@/components/ui/tech-icon";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-showcase project-${project.accent}`}>
      <div className="project-art">
        <div className="project-index">0{index + 1}</div>
        <div className="project-placeholder">
          <div className="placeholder-bar"><i /><i /><i /></div>
          <div className="placeholder-scene">
            <div className="placeholder-copy"><i /><strong>{project.title}</strong><i /><i /></div>
            <div className="placeholder-media"><span>Project screenshot</span></div>
          </div>
        </div>
        <div className="project-mobile-placeholder"><span>Screenshot</span></div>
        <span className="project-proof">{project.highlights[0]}</span>
      </div>
      <div className="project-info">
        <p className="eyebrow">{project.label}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tech" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 7).map((technology) => <TechIcon key={technology} name={technology} compact />)}
        </div>
        <div className="project-links">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink aria-hidden="true" /></a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <Code2 aria-hidden="true" /></a>
          <Link href={`/projects/${project.slug}`}>Case study <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
