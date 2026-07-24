import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="page-hero">
      <Container>
        <p className="eyebrow">404 · Route not found</p>
        <h1 className="page-title">This path does not lead to a product decision.</h1>
        <p className="page-intro">
          The page may have moved, or the address may be incomplete. Selected work is the best
          place to continue.
        </p>
        <div className="hero-actions">
          <ButtonLink href="/work">Explore selected work</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Return home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
