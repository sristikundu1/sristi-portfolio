"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { skillCategories } from "@/content/skills";
import { SkillCategoryCard } from "./skill-category-card";

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-atmosphere" aria-hidden="true"><span /><span /></div>
      <Container>
        <motion.header
          className="skills-editorial-header"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.72, ease }}
        >
          <div className="skills-title-lockup">
            <p><span>02</span> Technical toolkit</p>
            <h2 id="skills-title">Built with intention.<br /><em>Shipped with care.</em></h2>
          </div>
          <p className="skills-intro">
            A product-minded stack for turning complex requirements into fast,
            accessible and memorable interfaces.
          </p>
        </motion.header>

        <div className="skills-bento">
          {skillCategories.map((category, index) => (
            <SkillCategoryCard category={category} index={index} key={category.title} />
          ))}
        </div>

        <motion.div
          className="skills-principle"
          initial={reducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <span aria-hidden="true">&lt;/&gt;</span>
          <p>Technology is the medium. The experience is the product.</p>
          <i aria-hidden="true" />
        </motion.div>
      </Container>
    </section>
  );
}
