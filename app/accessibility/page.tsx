import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Accessibility",
  description: "Accessibility statement for Sristi Kundu’s portfolio.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <article className="page-hero">
      <Container className="reading-container">
        <p className="eyebrow">Accessibility</p>
        <h1 className="page-title">Designed for more than one way of using the web.</h1>
        <p className="page-intro">
          This portfolio aims to conform to WCAG 2.2 Level AA. It supports keyboard navigation,
          visible focus, semantic landmarks, responsive reflow, sufficient contrast, and reduced
          motion preferences.
        </p>
        <section className="case-section">
          <h2>Current approach</h2>
          <ul>
            <li>Essential content is rendered before client-side enhancement.</li>
            <li>Navigation, project links, forms, and theme controls are keyboard operable.</li>
            <li>Motion is removed or simplified when reduced motion is requested.</li>
            <li>Images include useful alternative text or are intentionally decorative.</li>
            <li>Form errors are associated with their fields and announced.</li>
          </ul>
        </section>
        <section className="case-section">
          <h2>Feedback</h2>
          <p>
            If something prevents you from using this site, email{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Please include the page
            and the behavior you encountered.
          </p>
        </section>
      </Container>
    </article>
  );
}
