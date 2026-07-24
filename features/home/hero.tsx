import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/layout/container";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero-grid">
        <div>
          <Reveal>
            <p className="status-line">Open to product-focused engineering opportunities</p>
            <h1 id="hero-title">
              Clear interfaces. <em>Dependable</em> systems.
            </h1>
            <p className="hero-copy">
              I’m Sristi Kundu, a frontend-focused software engineer creating accessible,
              responsive products across commerce, recruitment, and service platforms.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/work">Explore selected work</ButtonLink>
              <ButtonLink href={siteConfig.legacyResume} external variant="secondary">
                Open résumé
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <Reveal className="signal-graphic" delay={0.08}>
          <div className="signal-orbit" aria-hidden="true" />
          <div className="signal-core">UI × Systems</div>
          <div className="signal-caption" aria-hidden="true">
            <span>clarity</span>
            <span>evidence</span>
            <span>iteration</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
