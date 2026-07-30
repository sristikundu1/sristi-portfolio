import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-meta">
        <p>© {new Date().getFullYear()} Sristi Kundu</p>
        <p>Thoughtfully designed. Carefully engineered.</p>
        <nav aria-label="Footer links">
          <Link href="/#work">Work</Link>
          <Link href="/resume">Résumé</Link>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </Container>
    </footer>
  );
}
