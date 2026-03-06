"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { techGroups } from "@/lib/site-data";

export function TechStackSection() {
  return (
    <section id="tech" className="scroll-mt-24 py-20" aria-labelledby="tech-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Tech Stack"
            title="Tools I Build With"
            subtitle="Grouped capabilities with practical confidence levels based on projects and active learning."
          />
        </SectionReveal>

        <div id="tech-title" className="grid gap-6 md:grid-cols-2">
          {techGroups.map((group, index) => (
            <SectionReveal key={group.category} delay={index * 0.06}>
              <article className="premium-card rounded-2xl p-6">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary">{group.category}</h3>

                <ul className="mt-5 space-y-4">
                  {group.skills.map((skill) => (
                    <motion.li
                      key={skill.name}
                      whileHover={{ y: -2 }}
                      className="rounded-xl border border-border bg-background/70 p-3"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-semibold text-text-primary">{skill.name}</span>
                        <span className="text-xs font-semibold text-text-secondary">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-card">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-secondary-olive to-primary-olive"
                        />
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
