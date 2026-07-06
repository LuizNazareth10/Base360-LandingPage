"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Container, Reveal, SectionTag } from "./ui";
import { Quote } from "lucide-react";

function Counter({
  to,
  suffix = "",
  prefix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    prefix + v.toFixed(decimals) + suffix
  );

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { to: 100, suffix: "%", label: "of comments captured & tracked", decimals: 0 },
  { to: 8, suffix: "×", label: "faster first response", decimals: 0 },
  { to: 63, suffix: "%", label: "more qualified leads worked", decimals: 0 },
  { to: 12, suffix: "h", label: "saved per rep, every week", decimals: 0 },
];

export function Results() {
  return (
    <section id="results" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionTag>The impact</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
              Nothing missed.
              <span className="gradient-text"> Everything closed.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="ring-glow h-full rounded-3xl border border-line bg-ink-2/40 p-7 text-center">
                <div className="font-display text-[40px] font-semibold gradient-text sm:text-[52px]">
                  <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <div className="mt-2 text-[13.5px] leading-snug text-muted">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <figure className="ring-glow relative mt-8 overflow-hidden rounded-3xl border border-line bg-ink-2/40 p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-violet/10 blur-3xl" />
            <Quote className="h-9 w-9 text-violet-soft/50" />
            <blockquote className="mt-5 max-w-3xl font-display text-[22px] font-medium leading-snug text-fg sm:text-[28px]">
              “We went from missing comments to closing them. Base360 turned our
              social feed into our best-performing sales channel — without adding
              headcount.”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan text-[14px] font-bold text-white">
                MR
              </span>
              <div>
                <div className="text-[14.5px] font-semibold text-fg">
                  Maya Reyes
                </div>
                <div className="text-[13px] text-faint">
                  Head of Growth, a D2C skincare brand
                </div>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
