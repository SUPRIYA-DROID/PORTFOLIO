"use client";

import Link from "next/link";
import { useRef } from "react";

type MagneticButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function MagneticButton({ href, children, className = "" }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const onMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    ref.current.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  };

  const reset = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      className={`inline-flex min-w-[10rem] items-center justify-center rounded-full border-2 border-primary-olive/30 bg-white px-6 py-3 text-sm font-medium text-text-primary transition-all duration-300 hover:scale-105 hover:border-primary-olive hover:bg-primary-olive/10 hover:text-primary-olive hover:shadow-lg hover:shadow-primary-olive/20 ${className}`}
    >
      {children}
    </Link>
  );
}
