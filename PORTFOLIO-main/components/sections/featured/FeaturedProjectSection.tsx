import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { featuredProject } from "@/lib/site-data";

export function FeaturedProjectSection() {
  return (
    <section id="featured" className="scroll-mt-24 py-20" aria-labelledby="featured-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Featured"
            title="Spotlight Project"
            subtitle="A flagship project that reflects my product thinking, engineering depth, and UI craft."
          />
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <article id="featured-title" className="premium-card grid gap-8 rounded-2xl p-6 lg:grid-cols-[56%_44%] lg:p-8">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                width={1200}
                height={800}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="font-heading text-3xl font-bold tracking-tight text-text-primary">{featuredProject.title}</h3>
              <p className="mt-4 leading-relaxed text-text-secondary">{featuredProject.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {featuredProject.tech.map((item) => (
                  <li key={item} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-text-secondary">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href={featuredProject.githubUrl}>GitHub</MagneticButton>
                <MagneticButton href={featuredProject.liveUrl}>Live Demo</MagneticButton>
              </div>
            </div>
          </article>
        </SectionReveal>
      </div>
    </section>
  );
}
