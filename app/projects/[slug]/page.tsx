import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { getProject, projects } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createMetadata({ title: project.title, description: project.description, path: `/projects/${slug}` });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <header className="case-hero">
        <Container>
          <p className="eyebrow">{project.label}</p>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-summary">{project.description}</p>
          <div className="hero-actions">
            <ButtonLink href={project.liveUrl} external>Live demo</ButtonLink>
            <ButtonLink href={project.githubUrl} external variant="secondary">GitHub</ButtonLink>
          </div>
          <dl className="case-meta">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Focus</dt><dd>{project.label}</dd></div>
            <div><dt>Stack</dt><dd>{project.technologies.slice(0, 3).join(" · ")}</dd></div>
          </dl>
        </Container>
      </header>
      <Container>
        <section className="case-section">
          <p className="eyebrow">Product</p><h2>Problem and solution</h2>
          <p><strong>Problem:</strong> {project.problem}</p><p><strong>Solution:</strong> {project.solution}</p>
        </section>
        <section className="case-section">
          <p className="eyebrow">System</p><h2>Architecture at a glance</h2>
          <div className="architecture">{project.architecture.map((node) => <div className="architecture-node" key={node}>{node}</div>)}</div>
          <div className="tag-list">{project.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}</div>
        </section>
        <section className="case-section">
          <p className="eyebrow">Engineering</p><h2>Important decisions</h2>
          {project.decisions.map((decision) => <article key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></article>)}
        </section>
        <section className="case-section">
          <h2>Inspect the product</h2>
          <div className="hero-actions">
            <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Open live product <ArrowUpRight aria-hidden="true" size={17} /></a>
            <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><Code2 aria-hidden="true" size={17} />View source</a>
          </div>
        </section>
      </Container>
    </>
  );
}
