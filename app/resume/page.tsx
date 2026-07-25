import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { education, experiences } from "@/content/experience";
import { skillGroups } from "@/content/profile";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Résumé",
  description: "Accessible résumé for frontend developer Sristi Kundu.",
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
          <div className="hero-actions"><ButtonLink href={siteConfig.resume} external>Download PDF</ButtonLink></div>
        </aside>
        <div>
          <section className="resume-section"><h2>Profile</h2><p>Frontend developer with over one year of experience creating responsive interfaces, integrating APIs, and building maintainable React and Next.js applications.</p></section>
          <section className="resume-section">
            <h2>Experience</h2>
            {experiences.map((item) => <article key={item.role}><h3>{item.role} · {item.organization}</h3><p>{item.period} · {item.location}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}
          </section>
          <section className="resume-section"><h2>Selected work</h2>{projects.map((project) => <article key={project.slug}><h3>{project.title}</h3><p>{project.description}</p></article>)}</section>
          <section className="resume-section">
            <h2>Skills</h2>
            {skillGroups.map((group) => <div key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div></div>)}
          </section>
          <section className="resume-section">
            <h2>Education</h2>
            {education.map((item) => <article key={item.degree}><h3>{item.degree}</h3><p>{item.organization} · {item.period} · {item.result}</p></article>)}
          </section>
        </div>
      </Container>
    </header>
  );
}
