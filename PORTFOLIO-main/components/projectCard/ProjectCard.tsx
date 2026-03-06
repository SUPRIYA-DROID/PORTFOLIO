"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/site-data";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.18c0 5.2 3.36 9.6 8.03 11.16.59.11.8-.26.8-.57v-2.2c-3.27.73-3.96-1.61-3.96-1.61-.53-1.39-1.3-1.76-1.3-1.76-1.07-.75.08-.74.08-.74 1.17.09 1.79 1.24 1.79 1.24 1.05 1.83 2.74 1.3 3.4.99.1-.79.4-1.3.73-1.6-2.61-.31-5.36-1.35-5.36-6 0-1.32.46-2.4 1.22-3.24-.12-.31-.53-1.56.12-3.26 0 0 1-.33 3.3 1.24a11.1 11.1 0 0 1 6 0c2.3-1.57 3.3-1.24 3.3-1.24.65 1.7.24 2.95.12 3.26.76.84 1.22 1.92 1.22 3.24 0 4.66-2.76 5.69-5.38 6 .42.37.8 1.08.8 2.19v3.24c0 .31.21.68.81.57A11.7 11.7 0 0 0 23.5 12.18 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 stroke-current" fill="none" strokeWidth="2">
      <path d="M14 5h5v5" />
      <path d="M10 14L19 5" />
      <path d="M19 14v5h-14v-14h5" />
    </svg>
  );
}

const sizeClassMap = {
  compact: "p-5",
  regular: "p-6",
  tall: "p-7",
} as const;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const sizeClass = sizeClassMap[project.size ?? "regular"];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.07, duration: 0.55 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`premium-card group mb-6 break-inside-avoid rounded-2xl ${sizeClass} border-2 border-primary-olive/15 transition-all duration-300 hover:border-primary-olive/40 hover:shadow-[0_18px_45px_-28px_rgba(63,74,52,0.55)] hover:[box-shadow:0_0_0_2px_rgba(107,119,85,0.35),0_18px_45px_-28px_rgba(63,74,52,0.55)]`}
    >
      <h3 className="font-heading text-2xl font-extrabold tracking-tight text-text-primary">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <li
            key={`${project.title}-${item}`}
            className="rounded-full border border-primary-olive/30 bg-primary-olive/10 px-2.5 py-1 text-[11px] font-semibold text-text-primary transition-all duration-300 hover:border-primary-olive/50 hover:bg-primary-olive/15"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-2">
        <Link
          href={project.githubUrl}
          aria-label={`${project.title} GitHub repository`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-olive/30 bg-background text-text-primary transition-all duration-300 hover:border-primary-olive hover:bg-primary-olive/10 hover:text-primary-olive"
        >
          <GithubIcon />
        </Link>
        <Link
          href={project.liveUrl}
          aria-label={`${project.title} live demo`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary-olive bg-primary-olive text-white shadow-md shadow-primary-olive/25 transition-all duration-300 hover:bg-primary-olive/90 hover:shadow-lg hover:shadow-primary-olive/30"
        >
          <ExternalIcon />
        </Link>
      </div>
    </motion.article>
  );
}
