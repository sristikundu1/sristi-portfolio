import { Section } from "@/components/layout/section";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillGroups } from "@/content/profile";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technical toolkit" title="Tools chosen for the product.">
      <div className="skill-constellation">
        {skillGroups.map((group, index) => (
          <article className="skill-orbit" key={group.title}>
            <header><span>0{index + 1}</span><h3>{group.title}</h3></header>
            <div>
              {group.skills.map((skill) => <TechIcon key={skill} name={skill} />)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
