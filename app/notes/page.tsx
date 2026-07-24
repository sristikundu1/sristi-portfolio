import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Notes",
  description: "Working notes by Sristi Kundu on frontend engineering and product quality.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <>
      <header className="page-hero">
        <Container>
          <p className="eyebrow">Notes</p>
          <h1 className="page-title">Useful thinking, published deliberately.</h1>
          <p className="page-intro">
            This section is being developed as a small collection of evidence-based notes—not a
            feed of generic tutorials.
          </p>
        </Container>
      </header>
      <Section className="section-compact">
        <article className="note-card">
          <div>
            <p className="eyebrow">Editorial policy</p>
            <h2>Fewer notes, stronger conclusions.</h2>
            <p>
              Future writing will focus on architecture decisions, accessibility remediation,
              performance analysis, and lessons from real product constraints.
            </p>
          </div>
        </article>
      </Section>
    </>
  );
}
