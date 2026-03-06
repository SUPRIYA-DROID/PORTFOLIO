"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { highlights, profile, skills } from "@/lib/site-data";
import type { ReactNode } from "react";

// Reusable info card component
const InfoCard = ({ icon, text }: { icon: ReactNode; text: string }) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.02 }}
    className="flex items-center gap-3 rounded-xl border border-primary-olive/20 bg-primary-olive/5 px-3 py-3 transition-all duration-300 hover:border-primary-olive/40 hover:bg-primary-olive/10 hover:shadow-md"
  >
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-olive/15 text-primary-olive">
      {icon}
    </div>
    <p className="text-xs font-semibold leading-tight text-text-primary">{text}</p>
  </motion.div>
);

export function AboutSection() {
  // Combined info cards data
  const infoCards = [
    {
      text: profile.status,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      text: profile.university,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      text: profile.degree,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      text: "Backend Development",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
    },
    {
      text: "Frontend Interfaces",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      text: "AI / Machine Learning",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      text: "Scalable Systems",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
    },
  ];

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
          <SectionReveal className="premium-card rounded-3xl border-2 border-primary-olive/15 p-7 transition-all duration-300 hover:border-primary-olive/30 sm:p-8">
            <h3 id="about-title" className="font-heading text-2xl font-bold tracking-tight text-text-primary">
              Professional Summary
            </h3>
            <p className="mt-4 leading-relaxed text-text-secondary">
              {profile.aboutIntro}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border-2 border-primary-olive/30 bg-primary-olive/10 px-3 py-1.5 text-xs font-semibold text-text-primary transition-all duration-300 hover:border-primary-olive/50 hover:bg-primary-olive/15"
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* Profile & Focus Cards */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {infoCards.map((card, index) => (
                <InfoCard key={index} icon={card.icon} text={card.text} />
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08} className="premium-card rounded-3xl border-2 border-primary-olive/15 p-6 transition-all duration-300 hover:border-primary-olive/30 sm:p-7">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary">Skills</h3>

            <div className="mt-5 space-y-5">
              {skills.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-olive">{group.category}</p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <motion.li
                        key={`${group.category}-${item}`}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="rounded-full border-2 border-border bg-background px-3 py-1.5 text-xs font-semibold text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-olive hover:bg-primary-olive/5"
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
