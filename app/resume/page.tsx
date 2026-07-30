import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Résumé",
  description: "Résumé preview and PDF download for frontend developer Sristi Kundu.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <section className="resume-preview-page" aria-labelledby="resume-title">
      <Container>
        <header className="resume-preview-header">
          <div>
            <p className="eyebrow">Résumé</p>
            <h1 id="resume-title">Experience, skills<br /><em>and selected work.</em></h1>
          </div>
          <a className="resume-download" href={siteConfig.resume} download>
            <Download aria-hidden="true" />
            Download résumé
          </a>
        </header>

        <div className="resume-document-frame">
          <iframe
            src={`${siteConfig.resume}#view=FitH&toolbar=0`}
            title="Sristi Kundu résumé PDF preview"
          />
          <p>
            PDF preview unavailable.{" "}
            <a href={siteConfig.resume} download>Download the résumé</a>.
          </p>
        </div>
      </Container>
    </section>
  );
}
