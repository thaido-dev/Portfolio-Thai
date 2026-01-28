import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { StatsSection } from "./components/StatsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Header />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <Footer />
    </div>
  );
}
