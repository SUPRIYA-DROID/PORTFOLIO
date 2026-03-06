"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useState } from "react";
import { profile } from "@/lib/site-data";

const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export function HeroSection() {
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const handleButtonClick = (buttonId: string) => {
    setActiveButton(buttonId);
  };

  const getButtonClass = (buttonId: string) => {
    const baseClass = "inline-flex min-w-[10rem] items-center justify-center rounded-full border-2 px-6 py-3 text-sm font-bold transition-all duration-300 hover:scale-105";
    
    if (activeButton === buttonId) {
      return `${baseClass} border-primary-olive bg-primary-olive text-white shadow-lg shadow-primary-olive/30`;
    }
    
    return `${baseClass} border-border bg-background text-text-primary hover:border-primary-olive/50 hover:shadow-md dark:border-border dark:bg-background dark:text-text-primary`;
  };

  return (
    <section id="hero" className="relative scroll-mt-24 py-20" aria-labelledby="hero-title">
      <motion.span
        aria-hidden="true"
        animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[10%] top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(138,150,114,0.3)_0%,rgba(138,150,114,0.05)_65%,transparent_100%)]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ y: [0, 10, 0], x: [0, -6, 0] }}
        transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-8 top-40 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(196,167,125,0.22)_0%,rgba(196,167,125,0.06)_70%,transparent_100%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={heroStagger}>
          <motion.p variants={heroItem} className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-secondary-olive">
            Portfolio
          </motion.p>
          <motion.h1
            variants={heroItem}
            id="hero-title"
            className="font-heading text-5xl font-black leading-[0.88] tracking-[-1px] text-text-primary sm:text-6xl md:text-7xl xl:text-[6.8rem]"
          >
            Nallakukkala Supriya
          </motion.h1>
          <motion.p variants={heroItem} className="mt-5 text-2xl font-semibold text-accent-dark">{profile.tagline}</motion.p>
          <motion.p variants={heroItem} className="mt-3 max-w-xl text-base text-text-secondary">{profile.valueStatement}</motion.p>

          <motion.div variants={heroItem} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={() => handleButtonClick('projects')}
              className={getButtonClass('projects')}
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={() => handleButtonClick('contact')}
              className={getButtonClass('contact')}
            >
              Contact Me
            </a>
            <a
              href={profile.resumeUrl}
              onClick={() => handleButtonClick('resume')}
              className={getButtonClass('resume')}
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
