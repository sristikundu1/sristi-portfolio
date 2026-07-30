"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Mail, MapPin } from "lucide-react";
import type { ProfessionalExperience } from "@/content/professional-experience";
import { ExperienceTechIcon } from "./experience-tech-icon";

const ease = [0.22, 1, 0.36, 1] as const;

export function ExperienceCard({ experience, index }: { experience: ProfessionalExperience; index: number }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={`experience-card experience-card-${experience.accent}`}
      initial={reducedMotion ? false : { opacity: 0, x: index % 2 ? 42 : -42, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease }}
      tabIndex={0}
    >
      <div className="experience-card-glow" aria-hidden="true" />
      <header className="experience-card-header">
        <motion.div
          className="experience-company-mark"
          whileHover={reducedMotion ? undefined : { rotate: -5, scale: 1.06 }}
          transition={{ duration: 0.28, ease }}
          aria-hidden="true"
        >
          {experience.mark}
        </motion.div>
        <div className="experience-company">
          <p>{experience.organization}</p>
          <h3>{experience.role}</h3>
        </div>
        <span className="experience-index" aria-hidden="true">0{index + 1}</span>
      </header>

      <div className="experience-facts">
        <span>{experience.employmentType}</span>
        <time>{experience.period}</time>
        <span>{experience.industry}</span>
      </div>

      <p className="experience-location"><MapPin aria-hidden="true" />{experience.location}</p>
      {experience.description && <p className="experience-company-description">{experience.description}</p>}

      <ul className="experience-technologies" aria-label={`${experience.organization} technologies`}>
        {experience.technologies.map((technology) => <ExperienceTechIcon name={technology} key={technology} />)}
      </ul>

      <div className="experience-details-grid">
        <div>
          <p className="experience-list-title">Responsibilities</p>
          <ul className="experience-list">
            {experience.responsibilities.map((responsibility) => <li key={responsibility}><span aria-hidden="true" />{responsibility}</li>)}
          </ul>
        </div>
        <div>
          <p className="experience-list-title">Contribution highlights</p>
          <ul className="experience-achievements">
            {experience.achievements.map((achievement) => <li key={achievement}><Check aria-hidden="true" />{achievement}</li>)}
          </ul>
        </div>
      </div>

      <footer className="experience-card-footer">
        <a href={experience.website} target="_blank" rel="noreferrer">
          Visit company <ArrowUpRight aria-hidden="true" />
        </a>
        {"email" in experience && experience.email && (
          <a href={`mailto:${experience.email}`}><Mail aria-hidden="true" />Email</a>
        )}
      </footer>
    </motion.article>
  );
}
