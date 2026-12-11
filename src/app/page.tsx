import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSlider } from "@/components/sections/ProjectsSlider";
import { SkillsVortex } from "@/components/sections/SkillsVortex";
import { BentoAISection } from "@/components/sections/BentoAISection";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSlider />
      <SkillsVortex />
      <BentoAISection />
      <ContactFooter />
    </main>
  );
}