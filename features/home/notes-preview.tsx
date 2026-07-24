import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/section";

export function NotesPreview() {
  return (
    <Section eyebrow="Writing / notes" title="Thinking in public, without publishing noise.">
      <article className="note-card">
        <div>
          <p className="eyebrow">Working note · Architecture</p>
          <h3>What a portfolio should prove before it tries to impress.</h3>
          <p>
            A practical field note on static-first delivery, accessible interaction, and turning
            project cards into evidence of engineering judgment.
          </p>
        </div>
        <Link className="button button-secondary" href="/notes/what-a-portfolio-should-prove">
          Read notes <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </article>
    </Section>
  );
}
