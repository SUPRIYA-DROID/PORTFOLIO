import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { githubRepos, profile } from "@/lib/site-data";

const heatmap = Array.from({ length: 56 }, (_, index) => (index * 17) % 5);

export function GithubActivitySection() {
  return (
    <section id="github" className="scroll-mt-24 py-20" aria-labelledby="github-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="GitHub Activity"
            title="Open Source Footprint"
            subtitle="A snapshot of my coding rhythm and recent repositories."
          />
        </SectionReveal>

        <div id="github-title" className="grid gap-6 lg:grid-cols-[42%_58%]">
          <SectionReveal delay={0.04}>
            <article className="premium-card rounded-2xl p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">Contribution Rhythm</p>
              <div className="mt-5 grid grid-cols-8 gap-2">
                {heatmap.map((value, index) => (
                  <span
                    key={`cell-${index}`}
                    className="h-5 rounded"
                    style={{
                      backgroundColor:
                        value === 0
                          ? "rgba(218, 218, 218, 0.6)"
                          : value === 1
                            ? "rgba(138, 150, 114, 0.35)"
                            : value === 2
                              ? "rgba(138, 150, 114, 0.55)"
                              : value === 3
                                ? "rgba(107, 119, 85, 0.75)"
                                : "rgba(63, 74, 52, 0.92)",
                    }}
                  />
                ))}
              </div>
              <Link
                href={`https://github.com/${profile.githubUsername}`}
                className="mt-5 inline-flex text-sm font-semibold text-primary-olive hover:text-accent-dark"
                target="_blank"
                rel="noreferrer"
              >
                View Full GitHub Profile
              </Link>
            </article>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <article className="premium-card rounded-2xl p-6">
              <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary">Latest Repositories</h3>
              <ul className="mt-5 space-y-4">
                {githubRepos.map((repo) => (
                  <li key={repo.name} className="rounded-xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <Link href={repo.url} target="_blank" rel="noreferrer" className="text-base font-semibold text-text-primary hover:text-primary-olive">
                        {repo.name}
                      </Link>
                      <span className="text-xs font-semibold text-text-secondary">{repo.language}</span>
                    </div>
                    <p className="mt-2 text-sm text-text-secondary">{repo.description}</p>
                  </li>
                ))}
              </ul>
            </article>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
