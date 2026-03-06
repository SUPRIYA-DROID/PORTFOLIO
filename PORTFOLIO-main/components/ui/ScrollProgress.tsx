"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[60] h-1 bg-primary-olive transition-[width] duration-150"
      style={{ width: `${progress}%` }}
    />
  );
}
