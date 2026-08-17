"use client";

import Link from "next/link";
import { Code2, Menu, Network, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/content/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "./container";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const reducedMotion = useReducedMotion();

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

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktopQuery = window.matchMedia("(min-width: 68.001rem)");
    const closeAtDesktop = (event: MediaQueryListEvent) => event.matches && setOpen(false);
    desktopQuery.addEventListener("change", closeAtDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", closeAtDesktop);
    };
  }, [open]);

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
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="mobile-nav-overlay"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.24 }}
            />
            <motion.aside
              id="mobile-navigation"
              className="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reducedMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 34 }}
            >
              <nav aria-label="Mobile navigation links">
                {navigation.map((item) => {
                  const section = item.href.startsWith("/#") ? item.href.slice(2) : "";
                  return (
                    <Link
                      className={section === activeSection ? "is-active" : undefined}
                      key={item.href}
                      href={item.href}
                      aria-current={section === activeSection ? "location" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
