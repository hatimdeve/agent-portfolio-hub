import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { WorkSection } from '@/components/WorkSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { TechStackSection } from '@/components/TechStackSection';
import { EducationSection } from '@/components/EducationSection';
import { ContactSection, Footer } from '@/components/Footer';
import { useReveal } from '@/hooks/use-reveal';

const Index = () => {
  useReveal();
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <WorkSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
