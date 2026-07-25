import { Section } from "@/components/layout/section";
import { education } from "@/content/experience";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="The foundation behind the work.">
      <div className="education-grid">
        {education.map((item, index) => (
          <article key={item.degree}>
            <span>0{index + 1}</span>
            <p>{item.period}</p>
            <h3>{item.degree}</h3>
            <p>{item.organization}</p>
            <strong>{item.result}</strong>
          </article>
        ))}
      </div>
    </Section>
  );
}
