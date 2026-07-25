import { ArrowUpRight, Code2 } from "lucide-react";
import { Section } from "@/components/layout/section";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export function PublicWork() {
  return (
    <Section id="public-work" eyebrow="Public work" title="Code you can inspect.">
      <div className="repo-list">
        {projects.map((project) => (
          <a key={project.slug} href={project.githubUrl} target="_blank" rel="noreferrer">
            <Code2 aria-hidden="true" size={18} />
            <span><strong>{project.title}</strong><small>{project.label}</small></span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        ))}
        <a href={siteConfig.github} target="_blank" rel="noreferrer">
          <Code2 aria-hidden="true" size={18} />
          <span><strong>All repositories</strong><small>github.com/sristikundu1</small></span>
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
    </Section>
  );
}
