"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navItems, profile, socialLinks } from "@/lib/site-data";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M4.98 3.5A2.48 2.48 0 0 1 2.5 5.98 2.48 2.48 0 0 1 .02 3.5 2.48 2.48 0 0 1 2.5 1.02 2.48 2.48 0 0 1 4.98 3.5ZM.5 8h4V24h-4V8Zm7 0h3.83v2.2h.06c.53-1 1.85-2.2 3.8-2.2 4.06 0 4.81 2.67 4.81 6.15V24h-4v-7.1c0-1.7-.03-3.88-2.36-3.88-2.37 0-2.74 1.85-2.74 3.75V24h-4V8Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.18c0 5.2 3.36 9.6 8.03 11.16.59.11.8-.26.8-.57v-2.2c-3.27.73-3.96-1.61-3.96-1.61-.53-1.39-1.3-1.76-1.3-1.76-1.07-.75.08-.74.08-.74 1.17.09 1.79 1.24 1.79 1.24 1.05 1.83 2.74 1.3 3.4.99.1-.79.4-1.3.73-1.6-2.61-.31-5.36-1.35-5.36-6 0-1.32.46-2.4 1.22-3.24-.12-.31-.53-1.56.12-3.26 0 0 1-.33 3.3 1.24a11.1 11.1 0 0 1 6 0c2.3-1.57 3.3-1.24 3.3-1.24.65 1.7.24 2.95.12 3.26.76.84 1.22 1.92 1.22 3.24 0 4.66-2.76 5.69-5.38 6 .42.37.8 1.08.8 2.19v3.24c0 .31.21.68.81.57A11.7 11.7 0 0 0 23.5 12.18 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M2 5h20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm18.68 2H3.32L12 13.18 20.68 7ZM3 17h18V8.23l-8.39 6.03a1 1 0 0 1-1.22 0L3 8.23V17Z" />
    </svg>
  );
}

const socialItems = [
  { href: socialLinks.linkedIn, label: "LinkedIn", icon: <LinkedInIcon /> },
  { href: socialLinks.github, label: "GitHub", icon: <GitHubIcon /> },
  { href: socialLinks.email, label: "Email", icon: <MailIcon /> },
];

export function Sidebar() {
  const activeSection = useActiveSection(navItems.map((item) => item.id));

  return (
    <aside className="premium-card relative rounded-3xl border-2 border-primary-olive/15 p-5 sm:p-6 lg:fixed lg:left-8 lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-[calc(30%-2rem)] lg:max-w-md lg:overflow-auto">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="relative overflow-hidden rounded-2xl border-2 border-primary-olive/20 bg-card">
          <Image
            src="/profile.jpg"
            alt={profile.name}
            width={700}
            height={700}
            className="h-80 w-full object-cover object-center sm:h-96 lg:h-80"
            unoptimized
            priority
          />
          <div className="absolute right-3 top-3">
            <DarkModeToggle />
          </div>
        </div>

        <h2 className="mt-8 font-heading text-3xl font-extrabold tracking-tight text-text-primary">{profile.name}</h2>
        <p className="mt-1 text-sm font-medium text-text-secondary">{profile.role}</p>

        <nav className="mt-6" aria-label="Section navigation">
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className={`inline-flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-primary-olive text-white shadow-sm"
                        : "text-text-secondary hover:bg-card hover:text-text-primary"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-white" : "bg-border"}`} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-6 flex items-center gap-2">
          {socialItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
              aria-label={item.label}
              whileHover={{ y: -2, scale: 1.04 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary-olive/30 bg-background text-text-primary transition-all duration-300 hover:border-primary-olive hover:bg-primary-olive/10 hover:text-primary-olive hover:shadow-md hover:shadow-primary-olive/20"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </aside>
  );
}
