import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { experiences } from "@/content/experience";
import { skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Résumé",
  description: "Accessible web résumé for frontend developer Sristi Kundu.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <header className="page-hero">
      <Container className="resume-grid">
        <aside className="resume-aside">
          <p className="eyebrow">Résumé</p>
          <h1 className="page-title">Sristi Kundu</h1>
          <p className="page-intro">Frontend Developer · Dhaka, Bangladesh</p>
          <div className="hero-actions">
            <ButtonLink href={siteConfig.legacyResume} external>
              Download PDF
            </ButtonLink>
          </div>
        </aside>
        <div>
          <section className="resume-section">
            <h2>Profile</h2>
            <p>
              Frontend-focused developer building responsive product experiences with React,
              modern CSS, backend services, authentication, and data persistence.
            </p>
          </section>
          <section className="resume-section">
            <h2>Experience & education</h2>
            {experiences.map((item) => (
              <article key={`${item.role}-${item.period}`}>
                <h3>{item.role}</h3>
                <p>
                  {item.organization} · {item.period}
                </p>
                <p>{item.summary}</p>
              </article>
            ))}
          </section>
          <section className="resume-section">
            <h2>Selected work</h2>
            {projects.map((project) => (
              <article key={project.slug}>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </article>
            ))}
          </section>
          <section className="resume-section">
            <h2>Capabilities</h2>
            <div className="tag-list">
              {skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </header>
  );
}
