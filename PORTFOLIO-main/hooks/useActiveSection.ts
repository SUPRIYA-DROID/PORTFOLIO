"use client";

import { useEffect, useMemo, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const normalizedIds = useMemo(() => sectionIds, [sectionIds]);
  const [activeSection, setActiveSection] = useState(normalizedIds[0] ?? "");

  useEffect(() => {
    const onScroll = () => {
      const offset = 140;
      let current = normalizedIds[0] ?? "";

      for (const id of normalizedIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top;
        if (top - offset <= 0) current = id;
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [normalizedIds]);

  return activeSection;
}
