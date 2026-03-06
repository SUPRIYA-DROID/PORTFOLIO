"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { educationTimeline } from "@/lib/site-data";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24 py-20" aria-labelledby="education-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            eyebrow="Education"
            title="Education"
            subtitle="Academic timeline"
          />
        </SectionReveal>

        <SectionReveal delay={0.06} className="relative mx-auto max-w-4xl pl-8 sm:pl-10">
          <div className="absolute left-2 top-2 h-[90%] w-px bg-gradient-to-b from-primary-olive/50 via-primary-olive/30 to-transparent sm:left-3" aria-hidden="true" />

          <div className="space-y-5">
            {educationTimeline.map((item, index) => (
              <motion.article
                key={`${item.degree}-${item.yearRange}`}
                whileHover={{ y: -2 }}
                className="premium-card relative rounded-2xl border-2 border-primary-olive/10 p-6 transition-all duration-300 hover:border-primary-olive/30 hover:shadow-lg hover:shadow-primary-olive/10 sm:p-8"
              >
                <span
                  className="absolute -left-[1.9rem] top-8 h-4 w-4 rounded-full border-2 border-primary-olive bg-primary-olive/20 shadow-md shadow-primary-olive/30 ring-4 ring-background sm:-left-[2.15rem]"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-olive">{item.yearRange}</p>
                <h3
                  id={index === 0 ? "education-title" : undefined}
                  className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl"
                >
                  {item.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-text-secondary">{item.institution}</p>
                {item.location ? <p className="mt-1 text-sm text-text-secondary">{item.location}</p> : null}
              </motion.article>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
