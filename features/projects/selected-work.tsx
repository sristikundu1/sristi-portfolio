"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

const ease = [0.22, 1, 0.36, 1] as const;

export function SelectedWork() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="projects-section" id="work" aria-labelledby="projects-title">
      <div className="projects-background" aria-hidden="true"><span /><span /><span /></div>
      <Container>
        <motion.header
          className="projects-editorial-header"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.72, ease }}
        >
          <div>
            <p><span>01</span> Selected work</p>
            <h2 id="projects-title">Products with<br /><em>real depth.</em></h2>
          </div>
          <div className="projects-header-note">
            <span>03 projects</span>
            <p>Full-stack products shaped around real roles, workflows, payments and intelligent experiences.</p>
          </div>
        </motion.header>

        <div className="projects-collection">
          {projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
        </div>
      </Container>
    </section>
  );
}
