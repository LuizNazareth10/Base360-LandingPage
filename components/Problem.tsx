"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionTag } from "./ui";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  MetaIcon,
  SmsIcon,
} from "./BrandIcons";
import { Phone, Mail, AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";

type Scatter = {
  icon: ReactNode;
  text: string;
  meta: string;
  x: string;
  y: string;
  rot: number;
  color: string;
  danger?: boolean;
};

const scattered: Scatter[] = [
  { icon: <TikTokIcon className="h-4 w-4" />, text: "“how much is this??”", meta: "TikTok comment · 2h ago", x: "4%", y: "6%", rot: -5, color: "#ffffff", danger: true },
  { icon: <InstagramIcon className="h-4 w-4" />, text: "“is this in stock?”", meta: "Instagram DM · unseen", x: "52%", y: "0%", rot: 4, color: "#e879f9", danger: true },
  { icon: <WhatsAppIcon className="h-4 w-4" />, text: "“still waiting…”", meta: "WhatsApp · 40m ago", x: "60%", y: "34%", rot: -3, color: "#34e0a1" },
  { icon: <SmsIcon className="h-4 w-4" />, text: "“can I get a refund?”", meta: "SMS · missed", x: "2%", y: "44%", rot: 3, color: "#22d3ee", danger: true },
  { icon: <Phone className="h-4 w-4" />, text: "Missed call", meta: "Voicemail · 1h ago", x: "30%", y: "62%", rot: -4, color: "#ffb545" },
  { icon: <MetaIcon className="h-4 w-4" />, text: "“👀 interested”", meta: "Facebook comment", x: "66%", y: "66%", rot: 5, color: "#60a5fa" },
  { icon: <Mail className="h-4 w-4" />, text: "Newsletter reply", meta: "Email · unread", x: "20%", y: "24%", rot: 2, color: "#a385ff" },
];

const costs = [
  { stat: "42%", label: "of social comments go unanswered" },
  { stat: "5+", label: "disconnected tools per team" },
  { stat: "1 in 3", label: "high-intent leads slip away" },
];

export function Problem() {
  return (
    <section className="relative py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionTag>The problem</SectionTag>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-[520px] font-display text-[34px] font-semibold leading-[1.1] tracking-tight sm:text-[42px]">
                Your customers are everywhere.
                <span className="text-muted"> Your team can&apos;t be.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[500px] text-[16.5px] leading-relaxed text-muted">
                B2C brands are buried in messages and comments from everywhere —
                Instagram and TikTok comments and DMs, WhatsApp, SMS, calls, email —
                plus newsletters and marketing in yet another set of tools.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-[500px] text-[16.5px] leading-relaxed text-muted">
                Comments go unanswered, leads slip through, replies come late, and
                <span className="text-fg"> no one has a single view of the customer.</span>
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-3 gap-4">
                {costs.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-line bg-ink-2/40 p-4"
                  >
                    <div className="font-display text-2xl font-semibold text-fg sm:text-[28px]">
                      {c.stat}
                    </div>
                    <div className="mt-1.5 text-[12.5px] leading-snug text-faint">
                      {c.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Scattered chaos board */}
          <Reveal delay={0.1}>
            <div className="relative h-[440px] w-full rounded-3xl border border-line bg-ink-2/30 bg-dots overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent,rgba(6,7,13,0.7))]" />
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1.5 text-[12px] font-medium text-amber">
                <AlertTriangle className="h-3.5 w-3.5" />
                Scattered across tools
              </div>

              {scattered.map((s, i) => (
                <motion.div
                  key={s.text}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  style={{ left: s.x, top: s.y, rotate: `${s.rot}deg` }}
                  className="absolute w-[190px] animate-float"
                >
                  <div className="rounded-2xl border border-line-strong bg-ink-3/95 p-3 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.06]"
                        style={{ color: s.color }}
                      >
                        {s.icon}
                      </span>
                      <span className="text-[13.5px] font-medium text-fg">
                        {s.text}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[11px] text-faint">{s.meta}</span>
                      {s.danger && (
                        <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_8px] shadow-amber/70" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
