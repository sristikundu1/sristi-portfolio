import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { experiences } from "@/content/experience";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Experience",
  description: "Education and product-building experience for frontend developer Sristi Kundu.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <header className="page-hero">
        <Container>
          <p className="eyebrow">Experience</p>
          <h1 className="page-title">A foundation built through study, systems, and shipped work.</h1>
          <p className="page-intro">
            My experience combines formal computer-science education with complete product
            projects spanning interfaces, services, data, and deployment.
          </p>
          <div className="hero-actions">
            <ButtonLink href={siteConfig.legacyResume} external>
              Download résumé
            </ButtonLink>
          </div>
        </Container>
      </header>
      <Section className="section-compact">
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={`${item.role}-${item.period}`}>
              <p className="period">{item.period}</p>
              <div>
                <h2>{item.role}</h2>
                <p className="organization">
                  {item.organization} · {item.location}
                </p>
              </div>
              <p className="summary">{item.summary}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
