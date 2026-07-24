import Image from "next/image";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <Section>
      <div className="about-grid">
        <div className="portrait">
          <Image
            src="/images/about/sristi-kundu.jpg"
            alt="Sristi Kundu"
            fill
            sizes="(max-width: 768px) 100vw, 38vw"
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2>Curious about the details that make software feel trustworthy.</h2>
          <p>
            I’m a Computer Science and Engineering graduate from United International
            University. I care about interfaces that communicate clearly, adapt gracefully, and
            make complex product behavior easier to understand.
          </p>
          <p>
            My work spans React interfaces, backend services, data persistence, authentication,
            and the quality practices that connect them into a usable product.
          </p>
          <ButtonLink href="/about" variant="secondary">
            More about my approach
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
