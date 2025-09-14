import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutContent } from "@/components/about-content"
import { AboutStats } from "@/components/about-stats"
import { AboutTeam } from "@/components/about-team"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <AboutHero />
      <AboutContent />
      <AboutStats />
      <AboutTeam />
      <Footer />
    </main>
  )
}
