import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProjectCard } from "@/features/projects/project-card";
import { projects } from "@/content/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Selected work",
  description:
    "Selected product work by Sristi Kundu across commerce, recruitment, and service-management systems.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <header className="page-hero">
        <Container>
          <p className="eyebrow">Selected work</p>
          <h1 className="page-title">Products, decisions, and the systems behind them.</h1>
          <p className="page-intro">
            Each case study focuses on the problem, product behavior, technical boundaries, and
            improvements that matter beyond a polished screenshot.
          </p>
        </Container>
      </header>
      <Section className="section-compact">
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </Section>
    </>
  );
}
