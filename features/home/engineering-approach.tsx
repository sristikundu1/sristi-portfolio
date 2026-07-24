import { Section } from "@/components/layout/section";
import { capabilities } from "@/content/profile";

export function EngineeringApproach() {
  return (
    <Section
      eyebrow="Engineering approach"
      title="A deliberate path from ambiguity to evidence."
      intro="The visual layer matters, but the strongest interface starts with the right model and survives real constraints."
    >
      <div className="approach-grid">
        {capabilities.map((item) => (
          <article className="approach-step" key={item.title}>
            <span>{item.index}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
