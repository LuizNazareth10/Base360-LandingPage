"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Container, GradientButton } from "./ui";
import { OrbitVisual } from "./OrbitVisual";

const trust = ["Meta", "TikTok", "WhatsApp", "SMS", "Voice", "Email"];

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 lg:pb-28">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,255,0.22),transparent_65%)]" />
      <div className="pointer-events-none absolute right-0 top-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_70%)]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div custom={0} variants={rise} initial="hidden" animate="show">
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-2/60 px-3.5 py-1.5 text-[13px] text-muted">
              <Sparkles className="h-3.5 w-3.5 text-violet-soft" />
              AI-native platform for B2C brands
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-[42px] font-semibold leading-[1.04] tracking-tight sm:text-[56px] lg:text-[62px]"
          >
            Every conversation,
            <br />
            every channel,
            <br />
            <span className="gradient-text">every lead</span> — one system.
          </motion.h1>

          <motion.p
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted"
          >
            Base360 unifies every social comment, DM, and channel, automates the
            work with AI agents, and turns each conversation into a tracked lead —
            so nothing slips and every opportunity gets closed.
          </motion.p>

          <motion.div
            custom={3}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <GradientButton href="#join">
              Start free
              <ArrowRight className="h-4 w-4" />
            </GradientButton>
            <a
              href="#story"
              className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.02] px-5 py-3 text-[15px] font-semibold text-fg transition-colors hover:border-white/25 hover:bg-white/[0.05]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full brand-gradient">
                <Play className="h-3 w-3 fill-white text-white" />
              </span>
              See the flow
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-12"
          >
            <p className="text-[12.5px] uppercase tracking-[0.18em] text-faint">
              Unifies every channel
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {trust.map((t) => (
                <span
                  key={t}
                  className="text-[15px] font-medium text-muted/80 transition-colors hover:text-fg"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <OrbitVisual />
        </motion.div>
      </Container>
    </section>
  );
}
