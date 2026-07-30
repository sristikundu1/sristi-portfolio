"use client";

import { motion, useReducedMotion } from "motion/react";
import type { SkillCategory } from "@/content/skills";

const ease = [0.22, 1, 0.36, 1] as const;

export function SkillCategoryCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={`skill-category-card skill-category-${category.accent}`}
      initial={reducedMotion ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay: index * 0.07, ease }}
    >
      <div className="skill-card-glow" aria-hidden="true" />
      <header className="skill-card-header">
        <div>
          <p>{category.eyebrow}</p>
          <h3>{category.title}</h3>
        </div>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </header>
      <p className="skill-card-description">{category.description}</p>
      <ul className="skill-icon-grid" aria-label={`${category.title} technologies`}>
        {category.skills.map(({ name, icon: Icon, color }, skillIndex) => (
          <motion.li
            key={name}
            style={{ "--skill-color": color } as React.CSSProperties}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.84 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.05 + skillIndex * 0.035, ease }}
            whileHover={reducedMotion ? undefined : { y: -6, rotate: skillIndex % 2 ? 2 : -2 }}
          >
            <span className="skill-icon-shell"><Icon aria-hidden="true" /></span>
            <span>{name}</span>
            <small>Used in production workflows</small>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}
