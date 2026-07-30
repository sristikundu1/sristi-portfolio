"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Lightbulb, Target } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/types/project";
import { ProjectPlaceholder } from "./project-placeholder";
import { ProjectTechIcon } from "./project-tech-icon";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={`featured-project-card featured-project-${project.accent}`}
      initial={reducedMotion ? false : { opacity: 0, y: 52 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, ease }}
    >
      <div className="project-card-aura" aria-hidden="true" />
      <div className="project-card-visual">
        <motion.div
          className="project-visual-stage"
          whileHover={reducedMotion ? undefined : { y: -8, rotateX: 1.2, rotateY: index % 2 ? -1.4 : 1.4 }}
          transition={{ duration: 0.4, ease }}
        >
          <ProjectPlaceholder project={project} />
        </motion.div>
        <span className="project-card-number" aria-hidden="true">0{index + 1}</span>
      </div>

      <div className="project-card-content">
        <div className="project-meta-row">
          <span className="project-featured-badge"><i aria-hidden="true" />{index === 0 ? "Featured project" : "Selected project"}</span>
          <span>{project.role}</span>
        </div>
        <p className="project-card-label">{project.label}</p>
        <h3>{project.title}</h3>
        <p className="project-card-description">{project.description}</p>

        <div className="project-story" aria-label={`${project.title} product story`}>
          <div>
            <span><Target aria-hidden="true" />Problem</span>
            <p>{project.problem}</p>
          </div>
          <ArrowDown className="project-story-arrow" aria-hidden="true" />
          <div>
            <span><Lightbulb aria-hidden="true" />Solution</span>
            <p>{project.solution}</p>
          </div>
          <ArrowDown className="project-story-arrow" aria-hidden="true" />
          <div className="project-story-impact">
            <span><Check aria-hidden="true" />Impact</span>
            <ul>
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        </div>

        <ul className="project-technology-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => <ProjectTechIcon name={technology} key={technology} />)}
        </ul>

        <div className="project-action-row">
          <a className="project-action project-action-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
            <span>Live Demo</span><ArrowUpRight aria-hidden="true" />
          </a>
          <a className="project-action project-action-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" /><span>GitHub</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
