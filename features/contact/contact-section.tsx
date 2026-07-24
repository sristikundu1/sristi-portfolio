import { ArrowUpRight, Code2, Mail, Network } from "lucide-react";
import { Section } from "@/components/layout/section";
import { siteConfig } from "@/content/site";

const links = [
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
  { label: "GitHub", href: siteConfig.github, icon: Code2 },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Network },
];

export function ContactSection() {
  return (
    <Section>
      <div className="contact-panel">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Have a role or product problem that fits?</h2>
          <p>
            I’m interested in frontend, full-stack, software, and AI-adjacent product engineering
            opportunities where clarity and craft matter.
          </p>
        </div>
        <div className="contact-links">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span>
                <Icon aria-hidden="true" size={18} /> {label}
              </span>
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
