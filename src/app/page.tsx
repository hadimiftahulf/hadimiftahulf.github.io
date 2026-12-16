import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";
import { FlyShowcase } from "@/components/sections/fly-showcase";
import { BentoTiles } from "@/components/sections/bento-tiles";
import { PortfolioExplorer } from "@/components/sections/portfolio-explorer";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <div
      id="app-shell"
      className="min-h-screen bg-white text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]"
    >
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechStack />
        <FlyShowcase />
        <BentoTiles />
        <PortfolioExplorer />
        <ExperienceTimeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
