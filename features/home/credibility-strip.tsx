import { credibility } from "@/content/profile";
import { Container } from "@/components/layout/container";

export function CredibilityStrip() {
  return (
    <section className="credibility" aria-label="At a glance">
      <Container className="credibility-grid">
        {credibility.map((item) => (
          <div className="credibility-item" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}
