"use client";

import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const activeSection = useActiveSection(navItems.map((item) => item.id));

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-lg">
      <nav
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#hero"
          className="font-heading text-lg font-extrabold tracking-tight text-accent-dark"
        >
          Supriya
        </a>

        <div className="flex flex-1 items-center justify-end gap-3 overflow-hidden">
          <ul className="flex max-w-full items-center gap-2 overflow-x-auto pr-1 [scrollbar-width:none]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`inline-flex whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-primary-olive text-white shadow-md"
                        : "text-text-secondary hover:bg-card hover:text-text-primary"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <DarkModeToggle />
        </div>
      </nav>
    </header>
  );
}
