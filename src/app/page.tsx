import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IntroScreen } from "@/components/IntroScreen";
import { Navbar } from "@/components/Navbar";
import { PlaceholderGuard } from "@/components/PlaceholderGuard";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SkillGroup } from "@/components/SkillGroup";
import { Timeline } from "@/components/Timeline";

export default function HomePage() {
  return (
    <>
      <IntroScreen />
      <PlaceholderGuard />
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectShowcase />
        <Timeline />
        <SkillGroup />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
