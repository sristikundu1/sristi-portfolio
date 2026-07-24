import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Code2, ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Tag } from "@/components/ui/tag";
import { ButtonLink } from "@/components/ui/button";
import { projects, getProject } from "@/content/projects";
import { ArchitectureDiagram } from "@/features/projects/architecture-diagram";
import { createMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sectionIds = project.sections.map((section) => ({
    title: section.title,
    id: section.title.toLowerCase().replaceAll("&", "and").replaceAll(/[^a-z0-9]+/g, "-"),
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: { "@type": "Person", name: "Sristi Kundu" },
    url: `/work/${project.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }}
      />
      <header className="case-hero">
        <Container>
          <p className="eyebrow">{project.eyebrow}</p>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
          <div className="hero-actions">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external>
                Live product
              </ButtonLink>
            )}
            {project.githubUrls[0] && (
              <ButtonLink href={project.githubUrls[0].href} external variant="secondary">
                GitHub
              </ButtonLink>
            )}
          </div>
          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Product focus</dt>
              <dd>{project.eyebrow}</dd>
            </div>
            <div>
              <dt>Capabilities</dt>
              <dd>{project.capabilities.slice(0, 2).join(", ")}</dd>
            </div>
          </dl>
          <div className="case-image">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </Container>
      </header>

      <section className="section-compact">
        <Container className="case-grid">
          <aside className="case-toc" aria-label="Case study contents">
            <p>On this page</p>
            <a href="#overview">Overview</a>
            {sectionIds.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </aside>
          <div>
            <section className="case-section" id="overview">
              <h2>Overview</h2>
              <p>
                <strong>Problem.</strong> {project.problem}
              </p>
              <p>
                <strong>Response.</strong> {project.solution}
              </p>
              <div className="tag-list">
                {project.technologies.map((technology) => (
                  <Tag key={technology}>{technology}</Tag>
                ))}
              </div>
            </section>
            <ArchitectureDiagram />
            {project.sections.map((section, index) => (
              <section className="case-section" id={sectionIds[index].id} key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {(project.liveUrl || project.githubUrls.length > 0) && (
              <section className="case-section">
                <h2>Explore the implementation</h2>
                <div className="contact-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      <span>
                        <ExternalLink aria-hidden="true" size={18} /> Live product
                      </span>
                      <ExternalLink aria-hidden="true" size={18} />
                    </a>
                  )}
                  {project.githubUrls.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      <span>
                        <Code2 aria-hidden="true" size={18} /> {link.label}
                      </span>
                      <ExternalLink aria-hidden="true" size={18} />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
