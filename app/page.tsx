import { AboutPreview } from "@/features/about/about-preview";
import { ContactSection } from "@/features/contact/contact-section";
import { ExperiencePreview } from "@/features/experience/experience-preview";
import { Hero } from "@/features/home/hero";
import { Education } from "@/features/home/education";
import { Skills } from "@/features/home/skills";
import { SelectedWork } from "@/features/projects/selected-work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Skills />
      <ExperiencePreview />
      <Education />
      <AboutPreview />
      <ContactSection />
    </>
  );
}
