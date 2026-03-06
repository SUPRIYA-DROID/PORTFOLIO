import { Footer } from "@/components/footer/Footer";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { EducationSection } from "@/components/sections/education/EducationSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main className="mx-auto w-full max-w-[1400px] overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Sidebar />
        <div className="min-w-0 lg:ml-[calc(30%+2rem)]">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <ProjectsSection />
          <ContactSection />
          <Footer />
        </div>
      </main>
    </>
  );
}
