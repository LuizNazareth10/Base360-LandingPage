"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Reveal, SectionTag } from "./ui";
import { TikTokIcon } from "./BrandIcons";
import {
  MessageCircle,
  Send,
  Bot,
  Target,
  Phone,
  Mail,
  Check,
  Heart,
  Sparkles,
  PartyPopper,
} from "lucide-react";
import type { ReactNode } from "react";

/* =========================================================
   THE HERO EXAMPLE
   One comment, handled end to end by AI — the whole story.
   Auto-advancing stepper synced to per-step device screens.
   ========================================================= */

const steps = [
  {
    id: 1,
    icon: MessageCircle,
    tag: "The comment",
    title: "A customer comments on a TikTok post",
    body: "“how much is this?” — a real buying signal that would normally be lost in a flood of comments.",
    color: "#ffffff",
  },
  {
    id: 2,
    icon: Send,
    tag: "Public reply + DM",
    title: "The AI replies publicly, then slides into their DMs",
    body: "The AI agent responds to the comment for everyone to see, then opens a private one-to-one conversation.",
    color: "#e879f9",
  },
  {
    id: 3,
    icon: Bot,
    tag: "The conversation",
    title: "In the DM, the AI explains & answers questions",
    body: "It shares pricing, handles objections, and keeps the conversation moving — in a natural, on-brand voice.",
    color: "#a385ff",
  },
  {
    id: 4,
    icon: Target,
    tag: "The CRM",
    title: "The contact is added as a high-intent lead",
    body: "Every detail is captured on one customer record and scored, so sales sees the opportunity instantly.",
    color: "#34e0a1",
  },
  {
    id: 5,
    icon: Phone,
    tag: "The AI call",
    title: "The AI places a call with an AI voice",
    body: "A natural-sounding voice agent walks them through the product and answers live questions.",
    color: "#ffb545",
  },
  {
    id: 6,
    icon: Mail,
    tag: "Nurtured to close",
    title: "Enrolled into marketing & nurtured until they buy",
    body: "They join automated email flows, tied to the same record — nurtured until the sale closes.",
    color: "#22d3ee",
  },
];

/* ---------------- Per-step device screens ---------------- */

function Bubble({
  children,
  side = "left",
  brand = false,
}: {
  children: ReactNode;
  side?: "left" | "right";
  brand?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug ${
          brand
            ? "brand-gradient text-white"
            : side === "right"
              ? "bg-white/[0.08] text-fg"
              : "bg-white/[0.04] text-fg border border-line"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

function Screen1() {
  return (
    <div className="flex h-full flex-col">
      <div className="relative flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-ink-3 to-ink">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,255,0.18),transparent_60%)]" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-2.5 py-1 text-[11px] text-white backdrop-blur">
          <TikTokIcon className="h-3.5 w-3.5" /> @yourbrand
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-line-strong bg-black/50 p-3 backdrop-blur"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-[11px] font-bold text-white">
                J
              </span>
              <span className="text-[12.5px] font-semibold text-white">
                @jules_m
              </span>
              <span className="text-[11px] text-white/50">· 2m</span>
            </div>
            <p className="mt-2 text-[14px] text-white">how much is this? 😍</p>
            <div className="mt-2 flex items-center gap-4 text-white/50">
              <span className="flex items-center gap-1 text-[11px]">
                <Heart className="h-3.5 w-3.5" /> 128
              </span>
              <span className="flex items-center gap-1 text-[11px]">
                <MessageCircle className="h-3.5 w-3.5" /> Reply
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Screen2() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5 p-1">
      <div className="mb-1 flex items-center gap-2 text-[11.5px] text-faint">
        <TikTokIcon className="h-3.5 w-3.5 text-fg" /> Public comment thread
      </div>
      <Bubble>
        <span className="mb-0.5 block text-[11px] text-faint">@jules_m</span>
        how much is this? 😍
      </Bubble>
      <Bubble side="right" brand>
        <span className="mb-0.5 flex items-center gap-1 text-[11px] text-white/80">
          <Bot className="h-3 w-3" /> Base360 AI · reply
        </span>
        Hey! It&apos;s $89 ✨ Just sent you a DM with all the details →
      </Bubble>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-violet/30 bg-violet/[0.08] py-2 text-[12px] text-violet-soft"
      >
        <Send className="h-3.5 w-3.5" /> Sliding into DMs…
      </motion.div>
    </div>
  );
}

function Screen3() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5 p-1">
      <div className="mb-1 flex items-center gap-2 text-[11.5px] text-faint">
        <MessageCircle className="h-3.5 w-3.5 text-fg" /> Direct message
      </div>
      <Bubble brand>
        Hi Jules! 👋 It&apos;s $89 and ships free in 2 days. Want the size guide?
      </Bubble>
      <Bubble side="right">is it good for sensitive skin?</Bubble>
      <Bubble brand>
        Totally — it&apos;s fragrance-free and dermatologist-tested. Most people
        see results in ~2 weeks 💜
      </Bubble>
      <Bubble side="right">ok I&apos;m interested!</Bubble>
    </div>
  );
}

function Screen4() {
  return (
    <div className="flex h-full flex-col justify-center p-1">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-line-strong bg-ink-3/80 p-4"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-[15px] font-bold text-white">
            J
          </span>
          <div>
            <div className="text-[14px] font-semibold text-fg">Jules M.</div>
            <div className="text-[11.5px] text-faint">
              via TikTok · added just now
            </div>
          </div>
          <span className="ml-auto rounded-full bg-emerald/15 px-2.5 py-1 text-[11px] font-semibold text-emerald">
            High intent
          </span>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-[12.5px]">
            <span className="text-faint">Lead score</span>
            <span className="font-medium text-fg">86 / 100</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "86%" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full brand-gradient"
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2 text-[12px] text-muted">
          <Target className="h-3.5 w-3.5 text-emerald" />
          Assigned to sales pipeline · Stage: Interested
        </div>
      </motion.div>
    </div>
  );
}

function Screen5() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-1 text-center">
      <div className="relative">
        <span
          className="absolute -inset-6 rounded-full border border-amber/40"
          style={{ animation: "pulse-ring 2.4s ease-out infinite" }}
        />
        <span
          className="absolute -inset-6 rounded-full border border-amber/40"
          style={{ animation: "pulse-ring 2.4s ease-out infinite", animationDelay: "0.8s" }}
        />
        <span className="relative grid h-20 w-20 place-items-center rounded-full brand-gradient">
          <Phone className="h-8 w-8 text-white" />
        </span>
      </div>
      <div className="mt-8 text-[15px] font-semibold text-fg">
        Base360 AI Voice
      </div>
      <div className="mt-1 text-[12.5px] text-faint">calling Jules · 00:42</div>
      <div className="mt-5 flex items-end gap-1 h-8">
        {[6, 14, 22, 12, 26, 16, 10, 20, 8].map((h, i) => (
          <motion.span
            key={i}
            className="w-1 rounded-full brand-gradient"
            animate={{ height: [h, h * 1.8, h] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.08 }}
            style={{ height: h }}
          />
        ))}
      </div>
      <div className="mt-5 max-w-[220px] text-[12.5px] italic text-muted">
        “Hi Jules, I&apos;d love to walk you through how it works…”
      </div>
    </div>
  );
}

function Screen6() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-1">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-line bg-ink-3/70 p-3.5"
      >
        <div className="flex items-center gap-2 text-[12px] text-faint">
          <Mail className="h-3.5 w-3.5 text-cyan" /> Welcome flow · Email 1 of 4
        </div>
        <div className="mt-2 text-[13.5px] font-semibold text-fg">
          Welcome, Jules — here&apos;s 10% off ✨
        </div>
        <div className="mt-3 flex gap-4 text-[11px] text-faint">
          <span className="text-emerald">● Opened</span>
          <span className="text-emerald">● Clicked</span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center gap-3 rounded-2xl border border-emerald/30 bg-emerald/[0.08] p-4"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald/20 text-emerald">
          <PartyPopper className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[14px] font-semibold text-fg">
            Deal closed — $89
          </div>
          <div className="text-[12px] text-emerald">
            From one comment. No one lifted a finger.
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const screens = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6];

export function HeroStory() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 3600);
    return () => clearTimeout(t);
  }, [active, paused, inView]);

  const ActiveScreen = screens[active];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,255,0.12),transparent_65%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionTag>The hero example</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
              One comment.
              <span className="gradient-text"> Handled end to end by AI.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-muted">
              A single comment that would normally be missed becomes a closed
              customer — automatically, across every channel.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_420px]">
          {/* Step list */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              {/* vertical progress spine */}
              <div className="absolute left-[26px] top-3 bottom-3 w-px bg-line" />
              <div className="space-y-2">
                {steps.map((s, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setActive(i)}
                      className="relative flex w-full items-start gap-4 rounded-2xl p-3 text-left transition-colors duration-300 hover:bg-white/[0.02]"
                    >
                      <span
                        className={`relative z-10 grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl border transition-all duration-300 ${
                          isActive
                            ? "border-transparent"
                            : "border-line-strong bg-ink-2"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="story-active"
                            className="absolute inset-0 rounded-2xl brand-gradient"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                        <s.icon
                          className={`relative z-10 h-5 w-5 ${
                            isActive ? "text-white" : "text-muted"
                          }`}
                          strokeWidth={1.7}
                        />
                      </span>
                      <div className="pt-0.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11.5px] font-semibold uppercase tracking-wider ${
                              isActive ? "text-violet-soft" : "text-faint"
                            }`}
                          >
                            {String(s.id).padStart(2, "0")} · {s.tag}
                          </span>
                        </div>
                        <div
                          className={`mt-1 text-[15.5px] font-semibold transition-colors ${
                            isActive ? "text-fg" : "text-muted"
                          }`}
                        >
                          {s.title}
                        </div>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden text-[13.5px] leading-relaxed text-muted"
                            >
                              <span className="mt-1.5 block">{s.body}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                        {isActive && (
                          <div className="mt-2.5 h-[3px] w-full max-w-[220px] overflow-hidden rounded-full bg-white/[0.06]">
                            <motion.div
                              key={active}
                              initial={{ width: "0%" }}
                              animate={{ width: paused ? "0%" : "100%" }}
                              transition={{ duration: paused ? 0 : 3.6, ease: "linear" }}
                              className="h-full brand-gradient"
                            />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Device */}
          <div
            className="order-1 lg:order-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative mx-auto w-full max-w-[340px]">
              <div className="pointer-events-none absolute -inset-6 rounded-[48px] bg-violet/15 blur-3xl" />
              {/* phone frame */}
              <div className="relative rounded-[42px] border border-line-strong bg-ink-2 p-2.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
                <div className="relative h-[600px] overflow-hidden rounded-[34px] border border-line bg-ink">
                  {/* notch */}
                  <div className="absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black/70" />
                  {/* header */}
                  <div className="flex items-center justify-between border-b border-line px-5 pb-3 pt-6">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-lg brand-gradient">
                        <Sparkles className="h-3.5 w-3.5 text-white" />
                      </span>
                      <span className="text-[13px] font-semibold text-fg">
                        Base360
                      </span>
                    </div>
                    <span className="rounded-full border border-line px-2 py-0.5 text-[10.5px] text-faint">
                      Step {active + 1}/6
                    </span>
                  </div>
                  {/* screen body */}
                  <div className="h-[calc(600px-58px)] p-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.35 }}
                        className="h-full"
                      >
                        <ActiveScreen />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
