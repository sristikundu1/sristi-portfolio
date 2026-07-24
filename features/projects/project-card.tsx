import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { Tag } from "@/components/ui/tag";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="project-card">
      <Link className="project-media" href={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true">
        <Image
          src={project.image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 55vw"
        />
      </Link>
      <div className="project-content">
        <p className="eyebrow">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-list" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>
        <Link className="button button-quiet project-link" href={`/work/${project.slug}`}>
          Read case study
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </article>
  );
}
