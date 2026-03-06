import { ProjectCard } from "@/components/projectCard/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { projects } from "@/lib/site-data";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-20" aria-labelledby="projects-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Projects"
            title="Projects"
            subtitle="Selected work with concise project details."
          />
        </SectionReveal>

        <div id="projects-title" className="columns-1 gap-6 md:columns-2">
          {projects.map((project, index) => (
            <ProjectCard key={`${project.title}-${index}`} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
