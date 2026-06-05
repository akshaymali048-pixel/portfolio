import { AgentConsole } from "@/components/agent-console/AgentConsole";
import { ContactSection } from "@/components/contact/ContactSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { SkillGrid } from "@/components/skills/SkillGrid";

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <HeroSection />
      <SkillGrid />
      <ExperienceTimeline />
      <ProjectsShowcase />
      <AgentConsole />
      <ContactSection />
    </main>
  );
}
