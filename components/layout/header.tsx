"use client";

import Link from "next/link";
import { Code2, Menu, Network, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/content/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "./container";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    const sections = ["work", "skills", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      document.removeEventListener("keydown", close);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="site-header">
      <Container className="nav-shell">
        <Link className="brand" href="/" aria-label="Sristi Kundu, home"><span>SK</span><strong>Sristi Kundu</strong></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => {
            const section = item.href.startsWith("/#") ? item.href.slice(2) : "";
            return (
              <Link
                className={section === activeSection ? "is-active" : undefined}
                key={item.href}
                href={item.href}
                aria-current={section === activeSection ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-actions">
          <a className="icon-button desktop-social" href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 aria-hidden="true" /></a>
          <a className="icon-button desktop-social" href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Network aria-hidden="true" /></a>
          <ThemeToggle />
          <button className="icon-button menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </Container>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation"><Container>{navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</Container></nav>}
    </header>
  );
}
