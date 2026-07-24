import type { Metadata } from "next";
import { Code2, Mail, MapPin, Network } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/features/contact/contact-form";
import { siteConfig } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Contact Sristi Kundu about frontend and software engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <header className="page-hero">
      <Container className="contact-panel">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">Let’s discuss the problem, not just the position.</h1>
          <p className="page-intro">
            For roles, collaborations, or thoughtful product conversations, email is the most
            direct route. The form sends the same information privately.
          </p>
          <div className="contact-links">
            <a href={`mailto:${siteConfig.email}`}>
              <span>
                <Mail aria-hidden="true" size={18} /> {siteConfig.email}
              </span>
            </a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              <span>
                <Code2 aria-hidden="true" size={18} /> GitHub
              </span>
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              <span>
                <Network aria-hidden="true" size={18} /> LinkedIn
              </span>
            </a>
            <p>
              <MapPin aria-hidden="true" size={18} /> {siteConfig.location}
            </p>
          </div>
        </div>
        <ContactForm />
      </Container>
    </header>
  );
}
