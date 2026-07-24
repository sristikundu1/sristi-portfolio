import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Tag } from "@/components/ui/tag";
import { skills } from "@/content/profile";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "About Sristi Kundu, a frontend-focused developer based in Dhaka, Bangladesh.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <Container className="about-grid">
          <div>
            <p className="eyebrow">About Sristi</p>
            <h1 className="page-title">Software should make difficult things feel understandable.</h1>
            <p className="page-intro">
              I’m a CSE graduate from United International University, building responsive product
              experiences from Dhaka, Bangladesh.
            </p>
          </div>
          <div className="portrait">
            <Image
              src="/images/about/sristi-kundu-hero.jpg"
              alt="Sristi Kundu"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 38vw"
            />
          </div>
        </Container>
      </header>
      <Section
        eyebrow="Principles"
        title="Clarity is an engineering outcome."
        intro="I care about the connections between product behavior, interface structure, system boundaries, and the people who have to understand all three."
      >
        <div className="note-card">
          <div>
            <h3>I build beyond the happy path.</h3>
            <p>
              A polished screen is only one state. I’m interested in loading, empty, error,
              permission, deadline, payment, and recovery behavior—the moments where a product
              earns trust.
            </p>
          </div>
        </div>
        <div className="tag-list" aria-label="Selected capabilities">
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      </Section>
    </>
  );
}
