"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { highlights, profile, skills } from "@/lib/site-data";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-20" aria-labelledby="about-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="About"
            title="Crafting Reliable Digital Experiences"
            subtitle="A concise view of my profile, core strengths, and technical stack."
          />
        </SectionReveal>

        <div className="grid gap-8 lg:grid-cols-[52%_48%]">
          <SectionReveal className="premium-card rounded-3xl p-7 sm:p-8">
            <h3 id="about-title" className="font-heading text-2xl font-bold tracking-tight text-text-primary">
              Professional Summary
            </h3>
            <p className="mt-5 leading-relaxed text-text-secondary">
              {profile.aboutIntro}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <article className="rounded-xl border border-border bg-card px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">Status</p>
                <p className="mt-1 text-sm font-semibold text-text-primary">{profile.status}</p>
              </article>
              <article className="rounded-xl border border-border bg-card px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">College</p>
                <p className="mt-1 text-sm font-semibold text-text-primary">{profile.university}</p>
              </article>
              <article className="rounded-xl border border-border bg-card px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">Degree</p>
                <p className="mt-1 text-sm font-semibold text-text-primary">{profile.degree}</p>
              </article>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08} className="premium-card rounded-3xl p-6 sm:p-7">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary">Skills</h3>

            <div className="mt-5 space-y-5">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">{group.category}</p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <motion.li
                        key={`${group.category}-${item}`}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-olive"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
