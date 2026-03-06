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
      <main className="mx-auto grid w-full max-w-[1400px] gap-8 overflow-x-hidden px-4 py-6 sm:px-6 lg:grid-cols-[30%_70%] lg:px-8 lg:py-8">
        <Sidebar />
        <div className="min-w-0">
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
