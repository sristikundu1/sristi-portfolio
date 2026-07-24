import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { experiences } from "@/content/experience";

export function ExperiencePreview() {
  return (
    <Section
      eyebrow="Experience"
      title="Learning by building complete product journeys."
      intro="A foundation in computer science, developed through hands-on work across frontend and full-stack projects."
    >
      <div className="timeline">
        {experiences.map((item) => (
          <article className="timeline-item" key={`${item.role}-${item.period}`}>
            <p className="period">{item.period}</p>
            <div>
              <h3>{item.role}</h3>
              <p className="organization">
                {item.organization} · {item.location}
              </p>
            </div>
            <p className="summary">{item.summary}</p>
          </article>
        ))}
      </div>
      <Link className="button button-quiet" href="/experience">
        View complete experience <ArrowRight aria-hidden="true" size={18} />
      </Link>
    </Section>
  );
}
