import Link from "next/link";
import type { Project } from "@/lib/site-data";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-border bg-card p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl">
      <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary">
        {project.title}
      </h3>
      <p className="mt-3 text-base text-text-secondary">{project.description}</p>

      {"tech" in project && Array.isArray(project.tech) && project.tech.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold tracking-wide text-accent-dark"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex gap-3">
        <Link
          href={project.githubUrl}
          className="inline-flex items-center rounded-full border border-accent-dark px-4 py-2 text-sm font-semibold text-accent-dark transition-all duration-300 hover:bg-accent-dark hover:text-background"
        >
          GitHub
        </Link>
        <Link
          href={project.liveUrl}
          className="inline-flex items-center rounded-full border border-secondary-olive bg-secondary-olive px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-olive"
        >
          Live Demo
        </Link>
      </div>
    </article>
  );
}
