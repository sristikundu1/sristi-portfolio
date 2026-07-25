import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="page-hero">
      <Container>
        <p className="eyebrow">404 · Route not found</p>
        <h1 className="page-title">There’s nothing at this address.</h1>
        <p className="page-intro">The page may have moved. Selected work on the homepage is the best place to continue.</p>
        <div className="hero-actions">
          <ButtonLink href="/#work">Explore work</ButtonLink>
          <ButtonLink href="/" variant="secondary">Return home</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
