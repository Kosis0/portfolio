import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { ExperienceSection } from "@/components/experience-section"
import { WritingSection } from "@/components/writing-section"
import { Footer } from "@/components/footer"
import { getGithubSnapshot } from "@/lib/github"

export default async function Home() {
  const githubSnapshot = await getGithubSnapshot()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection githubSnapshot={githubSnapshot} />
        <ProjectsSection />
        <ExperienceSection />
        <CapabilitiesSection />
        <WritingSection />
      </main>
      <Footer />
    </div>
  )
}
