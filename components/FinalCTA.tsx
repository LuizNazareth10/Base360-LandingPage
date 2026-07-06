"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Container, GradientButton, Reveal } from "./ui";

const perks = [
  "Free to start",
  "2-minute setup",
  "No credit card",
  "Cancel anytime",
];

export function FinalCTA() {
  return (
    <section id="join" className="relative scroll-mt-24 py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="ring-glow relative overflow-hidden rounded-[36px] border border-line-strong bg-ink-2/60 px-6 py-16 text-center sm:px-16 sm:py-20">
            {/* animated glow backdrop */}
            <div className="pointer-events-none absolute inset-0 opacity-80">
              <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,255,0.28),transparent_65%)]" />
              <div className="absolute bottom-0 left-1/4 h-[280px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_70%)]" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-40" />

            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-3xl font-display text-[36px] font-semibold leading-[1.08] tracking-tight sm:text-[54px]"
              >
                Stop losing customers
                <br />
                <span className="gradient-text">in the comments.</span>
              </motion.h2>
              <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
                Bring every conversation, channel, and lead into one system. Let AI
                do the work — and close what you&apos;re missing today.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <GradientButton href="#" className="px-8 py-3.5 text-base">
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </GradientButton>
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full border border-line-strong bg-white/[0.02] px-8 py-3.5 text-base font-semibold text-fg transition-colors hover:border-white/25 hover:bg-white/[0.05]"
                >
                  Book a demo
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {perks.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1.5 text-[13.5px] text-muted"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald" />
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
