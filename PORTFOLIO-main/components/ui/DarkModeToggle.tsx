"use client";

import { useTheme } from "@/hooks/useTheme";

export function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-text-primary transition-all duration-300 hover:border-primary-olive hover:text-primary-olive dark:bg-card"
    >
      {theme === "dark" ? "\u2600" : "\u263e"}
    </button>
  );
}
