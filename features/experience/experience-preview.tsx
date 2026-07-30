"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Container } from "@/components/layout/container";
import { professionalExperiences } from "@/content/professional-experience";
import { ExperienceCard } from "./experience-card";

const ease = [0.22, 1, 0.36, 1] as const;

export function ExperiencePreview() {
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 42%"],
  });
  const timelineProgress = useSpring(scrollYProgress, { stiffness: 95, damping: 24, mass: 0.35 });

  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="experience-atmosphere" aria-hidden="true"><span /><span /></div>
      <Container>
        <motion.header
          className="experience-editorial-header"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.72, ease }}
        >
          <div>
            <p><span>03</span> Professional journey</p>
            <h2 id="experience-title">Experience that<br /><em>ships.</em></h2>
          </div>
          <div className="experience-header-note">
            <span>Industry experience</span>
            <p>Building production interfaces with design teams, backend engineers and real business constraints.</p>
          </div>
        </motion.header>

        <div className="experience-timeline" ref={timelineRef}>
          <div className="experience-timeline-rail" aria-hidden="true">
            <motion.span style={{ scaleY: reducedMotion ? 1 : timelineProgress }} />
          </div>
          {professionalExperiences.map((experience, index) => (
            <div className="experience-timeline-entry" key={`${experience.organization}-${experience.period}`}>
              <div className="experience-timeline-date" aria-hidden="true">
                <strong>{experience.startYear}</strong>
                <span>{index === 0 ? "Now" : "Internship"}</span>
              </div>
              <motion.div
                className="experience-timeline-node"
                initial={reducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease }}
                aria-hidden="true"
              >
                <i />
              </motion.div>
              <ExperienceCard experience={experience} index={index} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
