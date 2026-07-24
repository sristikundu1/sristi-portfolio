import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, siteConfig } from "@/content/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-primary">
          <div>
            <p className="eyebrow">Keep the conversation going</p>
            <h2>Thoughtful products start with a clear problem.</h2>
          </div>
          <a className="footer-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="footer-meta">
          <p>© {new Date().getFullYear()} Sristi Kundu. Designed and built with care.</p>
          <nav aria-label="Footer navigation">
            {navigation.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/accessibility">Accessibility</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
