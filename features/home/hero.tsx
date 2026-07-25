import Image from "next/image";
import { ArrowDown, Code2, MapPin, Network } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <Container className="hero-grid">
        <div className="hero-copy-block">
          <Reveal>
            <p className="hero-kicker"><span /> Frontend developer · Dhaka</p>
            <h1 id="hero-title">
              I build digital products that feel <em>alive.</em>
            </h1>
            <p className="hero-copy">
              I’m Sristi Kundu—building expressive, dependable interfaces with React,
              Next.js, TypeScript, payments, and AI.
            </p>
            <div className="hero-actions">
              <ButtonLink href="#work">Explore work</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">View résumé</ButtonLink>
              <a className="social-link" href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Code2 aria-hidden="true" /></a>
              <a className="social-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Network aria-hidden="true" /></a>
            </div>
          </Reveal>
        </div>
        <Reveal className="portrait-stage" delay={0.12}>
          <div className="portrait-glow" aria-hidden="true" />
          <div className="portrait-mask">
            <Image
              src="https://sristi-portfolio.surge.sh/assets/bannerpic-cKMWXJ74.jpg"
              alt="Sristi Kundu"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 42vw"
            />
          </div>
          <div className="portrait-detail" aria-hidden="true">
            <Image src="https://sristi-portfolio.surge.sh/assets/bannerpic-cKMWXJ74.jpg" alt="" fill sizes="130px" />
          </div>
          <div className="portrait-label portrait-role"><span>01</span> Frontend developer</div>
          <div className="portrait-label portrait-place"><MapPin aria-hidden="true" /> Dhaka, Bangladesh</div>
        </Reveal>
        <a className="scroll-cue" href="#work">Selected work <ArrowDown aria-hidden="true" /></a>
      </Container>
    </section>
  );
}
