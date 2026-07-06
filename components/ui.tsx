"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* ---------------------------------------------------------
   Small, reusable building blocks shared across sections.
   --------------------------------------------------------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-2/60 px-3.5 py-1.5 text-[12.5px] font-medium tracking-wide text-muted">
      <span className="h-1.5 w-1.5 rounded-full brand-gradient" />
      {children}
    </span>
  );
}

export function GradientButton({
  children,
  href = "#join",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_40px_-12px_rgba(139,92,255,0.7)] transition-transform duration-300 hover:scale-[1.03] active:scale-100 ${className}`}
    >
      <span className="absolute inset-0 brand-gradient" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </a>
  );
}

export function GhostButton({
  children,
  href = "#",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-white/[0.02] px-6 py-3 text-[15px] font-semibold text-fg transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.05] ${className}`}
    >
      {children}
    </a>
  );
}

/* Fade + rise on scroll into view */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
