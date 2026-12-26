import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedAppsSection } from "@/components/FeaturedAppsSection";
import { ProjectsGridSection } from "@/components/ProjectsGridSection";
import { AboutSection } from "@/components/AboutSection";
import { SunsetFooter } from "@/components/SunsetFooter";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturedAppsSection />
      <ProjectsGridSection />
      <AboutSection />
      <SunsetFooter />
    </main>
  );
}
