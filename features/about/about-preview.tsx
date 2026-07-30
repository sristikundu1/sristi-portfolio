"use client";

import { motion, useReducedMotion } from "motion/react";
import { BrainCircuit, Code2, Layers3, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";

const ease = [0.22, 1, 0.36, 1] as const;

const highlights = [
  { label: "Architecture", value: "Reusable components", icon: Code2, accent: "violet" },
  { label: "Quality", value: "Performance & accessibility", icon: Layers3, accent: "cyan" },
  { label: "Product", value: "User-focused decisions", icon: BrainCircuit, accent: "pink" },
  { label: "Practice", value: "Build, review, refine", icon: Sparkles, accent: "coral" },
] as const;

export function AboutPreview() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="about-section-premium" id="about" aria-labelledby="about-title">
      <div className="about-atmosphere" aria-hidden="true"><span /><span /></div>
      <Container>
        <motion.header
          className="about-editorial-header"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.72, ease }}
        >
          <p><span>04</span> About me</p>
          <h2 id="about-title">Frontend at heart.<br /><em>Curious beyond it.</em></h2>
        </motion.header>

        <div className="about-story-grid">
          <motion.div
            className="about-copy"
            initial={reducedMotion ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.78, ease }}
          >
            <p>
              I&apos;m a Frontend Developer and Computer Science graduate in Dhaka,
              interested in full-stack development and artificial intelligence.
            </p>
            <p>
              I approach interfaces as systems: reusable components, clear data flow and
              consistent interaction patterns that remain maintainable as products grow.
            </p>
            <p>
              Performance and accessibility are part of the implementation from the
              beginning, not checks added after the visual work is complete.
            </p>
            <p>
              I enjoy translating product requirements into responsive experiences that
              feel intuitive for users and practical for teams to evolve.
            </p>
          </motion.div>

          <div className="about-highlight-grid" aria-label="Professional focus">
            {highlights.map(({ label, value, icon: Icon, accent }, index) => (
              <motion.article
                className={`about-highlight about-highlight-${accent}`}
                key={label}
                initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.58, delay: index * 0.07, ease }}
                whileHover={reducedMotion ? undefined : { y: -6, rotate: index % 2 ? 0.5 : -0.5 }}
              >
                <span><Icon aria-hidden="true" /></span>
                <small>{label}</small>
                <strong>{value}</strong>
                <i aria-hidden="true">0{index + 1}</i>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.aside
          className="about-ai-workflow"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.7, ease }}
          aria-label="AI-assisted engineering workflow"
        >
          <div><BrainCircuit aria-hidden="true" /><span>AI-assisted workflow</span></div>
          <p>
            I use ChatGPT, Claude, Codex, Gemini and Cursor to accelerate research,
            architecture planning, debugging, code reviews, documentation and UI ideation
            while ensuring every implementation is reviewed and understood.
          </p>
        </motion.aside>
      </Container>
    </section>
  );
}
