"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaDiscord, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  SiExpress, SiFigma, SiFirebase, SiGit, SiGithub, SiMongodb,
  SiNextdotjs, SiNodedotjs, SiReact, SiRedux, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/content/site";

const roles = [
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
  "UI-focused Software Engineer",
  "Building Interactive Web Experiences",
] as const;

const technologies = [
  { name: "React", Icon: SiReact, className: "tech-react", delay: 0 },
  { name: "Next.js", Icon: SiNextdotjs, className: "tech-next", delay: -1.3 },
  { name: "TypeScript", Icon: SiTypescript, className: "tech-typescript", delay: -2.6 },
  { name: "Redux", Icon: SiRedux, className: "tech-redux", delay: -3.9 },
  { name: "Tailwind CSS", Icon: SiTailwindcss, className: "tech-tailwind", delay: -5.2 },
  { name: "Node.js", Icon: SiNodedotjs, className: "tech-node", delay: -6.5 },
  { name: "Express", Icon: SiExpress, className: "tech-express", delay: -7.8 },
  { name: "MongoDB", Icon: SiMongodb, className: "tech-mongodb", delay: -9.1 },
  { name: "Firebase", Icon: SiFirebase, className: "tech-firebase", delay: -10.4 },
  { name: "Git", Icon: SiGit, className: "tech-git", delay: -11.7 },
  { name: "GitHub", Icon: SiGithub, className: "tech-github", delay: -13 },
  { name: "Figma", Icon: SiFigma, className: "tech-figma", delay: -14.3 },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function TypewriterRole({ reducedMotion }: { reducedMotion: boolean | null }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [characters, setCharacters] = useState(reducedMotion ? roles[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const role = roles[roleIndex];
    const complete = characters === role.length;
    const empty = characters === 0;
    const timeout = window.setTimeout(() => {
      if (complete && !deleting) return setDeleting(true);
      if (empty && deleting) {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
        return;
      }
      setCharacters((current) => current + (deleting ? -1 : 1));
    }, complete && !deleting ? 1700 : deleting ? 35 : 68);
    return () => window.clearTimeout(timeout);
  }, [characters, deleting, reducedMotion, roleIndex]);

  return (
    <span className="hero-role-text">
      {roles[roleIndex].slice(0, characters)}
      <span className="hero-type-caret" aria-hidden="true" />
    </span>
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.62, ease } },
  };

  return (
    <section className="portfolio-hero" aria-labelledby="hero-title">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-glows" aria-hidden="true"><span /><span /><span /></div>

      <Container className="hero-premium-grid">
        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } } }}
        >
          <motion.p className="hero-hello" variants={item}><span aria-hidden="true" /> Hi, I&apos;m</motion.p>
          <motion.h1 id="hero-title" variants={item}>
            <span>SRISTI</span>{" "}
            <span className="hero-name-outline">KUNDU</span>
          </motion.h1>
          <motion.p className="hero-discipline" variants={item}>
            Frontend engineering <i /> Interaction design <i /> Product thinking
          </motion.p>
          <motion.div className="hero-role" aria-live="polite" variants={item}>
            <span className="hero-code-mark" aria-hidden="true">&lt;/&gt;</span>
            <TypewriterRole reducedMotion={reducedMotion} />
          </motion.div>
          <motion.p className="hero-one-liner" variants={item}>
            I build fast, accessible and beautiful web experiences.
          </motion.p>
          <motion.div className="hero-cta-row" variants={item}>
            <Link className="hero-button hero-button-primary" href="#work">
              <span>Explore Projects</span><ArrowUpRight aria-hidden="true" />
            </Link>
            <a className="hero-button hero-button-secondary" href={siteConfig.resume} download>
              <span>Download Resume</span><ArrowDown aria-hidden="true" />
            </a>
          </motion.div>
          <motion.nav className="hero-socials" aria-label="Social links" variants={item}>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /><span>GitHub</span></a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /><span>LinkedIn</span></a>
            <a href="https://discordapp.com/users/1192559944461979729" target="_blank" rel="noreferrer" aria-label="Discord"><FaDiscord aria-hidden="true" /><span>Discord</span></a>
            <a href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail aria-hidden="true" /><span>Email</span></a>
            <a href={siteConfig.resume} target="_blank" rel="noreferrer" aria-label="Resume"><FileText aria-hidden="true" /><span>Resume</span></a>
          </motion.nav>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reducedMotion ? false : { opacity: 0, x: 44, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18, ease }}
        >
          <div className="portrait-orbit portrait-orbit-outer" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
          <div className="portrait-backplate" aria-hidden="true" />
          <motion.div className="portrait-frame" whileHover={reducedMotion ? undefined : { y: -6, rotate: 0.4 }} transition={{ duration: 0.35, ease }}>
            <div className="portrait-inner">
              <Image
                src="/images/about/sristi-kundu-hero.jpg"
                alt="Sristi Kundu, frontend developer"
                fill
                priority
                sizes="(max-width: 767px) 82vw, (max-width: 1100px) 44vw, 520px"
              />
              <div className="portrait-light" aria-hidden="true" />
            </div>
            <div className="portrait-status"><span /> Available for opportunities</div>
            <div className="portrait-signature"><small>Based in</small><strong>Dhaka, BD</strong></div>
          </motion.div>

          <div className="technology-cloud" aria-label="Core technologies">
            {technologies.map(({ name, Icon, className, delay }, index) => (
              <motion.span
                className={`floating-tech ${className}`}
                key={name}
                title={name}
                style={{
                  "--float-delay": `${delay}s`,
                  "--orbit-index": index,
                  "--orbit-count": technologies.length,
                } as CSSProperties}
                whileHover={reducedMotion ? undefined : { scale: 1.18, rotate: 7, zIndex: 10 }}
              >
                <Icon aria-hidden="true" /><span className="sr-only">{name}</span>
              </motion.span>
            ))}
          </div>
        </motion.div>
      </Container>

      <a className="hero-scroll" href="#work"><span>Scroll to explore</span><i aria-hidden="true" /></a>
    </section>
  );
}
