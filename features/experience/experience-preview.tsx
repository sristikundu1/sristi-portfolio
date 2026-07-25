import { Section } from "@/components/layout/section";
import { experiences } from "@/content/experience";

export function ExperiencePreview() {
  return (
    <Section id="experience" eyebrow="Experience" title="Shipping interfaces in real teams.">
      <div className="career-timeline">
        {experiences.map((item, index) => (
          <article key={`${item.organization}-${item.period}`}>
            <div className="timeline-marker"><span>0{index + 1}</span></div>
            <div className="timeline-date"><strong>{item.period}</strong><span>{item.location}</span></div>
            <div className="timeline-role"><p>{item.organization}</p><h3>{item.role}</h3></div>
            {item.points.length > 0 && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          </article>
        ))}
      </div>
    </Section>
  );
}
