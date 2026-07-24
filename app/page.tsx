import { AboutPreview } from "@/features/about/about-preview";
import { ContactSection } from "@/features/contact/contact-section";
import { ExperiencePreview } from "@/features/experience/experience-preview";
import { CredibilityStrip } from "@/features/home/credibility-strip";
import { EngineeringApproach } from "@/features/home/engineering-approach";
import { Hero } from "@/features/home/hero";
import { NotesPreview } from "@/features/home/notes-preview";
import { SelectedWork } from "@/features/projects/selected-work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <SelectedWork />
      <EngineeringApproach />
      <ExperiencePreview />
      <NotesPreview />
      <AboutPreview />
      <ContactSection />
    </>
  );
}
