import { Container } from "@/components/layout/container";

export function AboutPreview() {
  return (
    <section className="about-compact" id="about" aria-labelledby="about-title">
      <Container className="about-line">
        <p className="eyebrow">About</p>
        <h2 id="about-title">
          Frontend developer based in Dhaka and a Computer Science graduate from United
          International University. I focus on reusable interfaces and complete product
          workflows—from authentication and data handling to payments and AI-assisted features.
        </h2>
      </Container>
    </section>
  );
}
