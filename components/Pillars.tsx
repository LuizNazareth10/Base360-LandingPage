"use client";

import { motion } from "framer-motion";
import { Container, Reveal, SectionTag } from "./ui";
import {
  Inbox,
  Bot,
  Target,
  Megaphone,
  Check,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  SmsIcon,
} from "./BrandIcons";

/* ---------- Mini visuals inside each pillar card ---------- */

function InboxVisual() {
  const rows = [
    { icon: <TikTokIcon className="h-3.5 w-3.5" />, name: "TikTok comment", msg: "how much is this?", color: "#fff", active: true },
    { icon: <InstagramIcon className="h-3.5 w-3.5" />, name: "Instagram DM", msg: "is this in stock?", color: "#e879f9" },
    { icon: <WhatsAppIcon className="h-3.5 w-3.5" />, name: "WhatsApp", msg: "thanks! 🙌", color: "#34e0a1" },
    { icon: <SmsIcon className="h-3.5 w-3.5" />, name: "SMS", msg: "can you call me?", color: "#22d3ee" },
  ];
  return (
    <div className="mt-6 space-y-2 rounded-2xl border border-line bg-ink/60 p-3">
      {rows.map((r, i) => (
        <motion.div
          key={r.name}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.08 }}
          className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
            r.active
              ? "border-violet/40 bg-violet/[0.08]"
              : "border-line bg-white/[0.015]"
          }`}
        >
          <span
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.06]"
            style={{ color: r.color }}
          >
            {r.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-medium text-fg">{r.name}</div>
            <div className="truncate text-[12px] text-faint">{r.msg}</div>
          </div>
          {r.active && (
            <span className="rounded-full bg-violet/20 px-2 py-0.5 text-[10.5px] font-medium text-violet-soft">
              New
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function MarketingVisual() {
  const metrics = [
    { label: "Sign-ups", value: "3,420", trend: "+18%" },
    { label: "Open rate", value: "62%", trend: "+9%" },
    { label: "Clicks", value: "1,180", trend: "+24%" },
  ];
  return (
    <div className="mt-6 grid grid-cols-3 gap-3">
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.1 }}
          className="rounded-2xl border border-line bg-ink/60 p-3.5"
        >
          <div className="text-[11.5px] text-faint">{m.label}</div>
          <div className="mt-1 font-display text-xl font-semibold text-fg">
            {m.value}
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-emerald">
            <TrendingUp className="h-3 w-3" />
            {m.trend}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function AgentVisual() {
  return (
    <div className="mt-6 space-y-2.5">
      {["Reply to comments", "Qualify leads", "Follow up & call"].map((t, i) => (
        <motion.div
          key={t}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + i * 0.1 }}
          className="flex items-center gap-2.5 rounded-xl border border-line bg-ink/60 px-3 py-2.5"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full brand-gradient">
            <Check className="h-3 w-3 text-white" />
          </span>
          <span className="text-[13px] text-fg">{t}</span>
        </motion.div>
      ))}
    </div>
  );
}

function CrmVisual() {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-ink/60 p-4">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] text-faint">Lead intent</span>
        <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[11px] font-semibold text-emerald">
          High
        </span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "86%" }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="h-full brand-gradient"
        />
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12.5px] text-muted">
        <Sparkles className="h-3.5 w-3.5 text-violet-soft" />
        Handed to sales — automatically
      </div>
    </div>
  );
}

const pillars = [
  {
    n: "01",
    icon: Inbox,
    title: "One unified inbox",
    sub: "Every comment, DM & channel",
    body: "Every social comment (Meta, TikTok), DMs, WhatsApp, SMS, phone calls, and email in one place. Never miss a comment again — and reply without logging into a single social platform.",
    visual: <InboxVisual />,
    span: "lg:col-span-3",
  },
  {
    n: "02",
    icon: Bot,
    title: "AI agents that do the work",
    sub: "Build agents for any task",
    body: "Build AI agents that reply to comments, answer customers, qualify leads, follow up, even call with an AI voice. Your team stops doing the repetitive work.",
    visual: <AgentVisual />,
    span: "lg:col-span-2",
  },
  {
    n: "03",
    icon: Target,
    title: "A built-in CRM for sales",
    sub: "Every conversation becomes a lead",
    body: "High-intent leads are surfaced and handed straight to the sales team, so nothing gets missed and every opportunity gets worked.",
    visual: <CrmVisual />,
    span: "lg:col-span-2",
  },
  {
    n: "04",
    icon: Megaphone,
    title: "Marketing & subscribers",
    sub: "Capture, send & track",
    body: "Capture subscribers from your website, design and send newsletters and email campaigns, and track it all — sign-ups, opens, clicks — tied to the same customer record.",
    visual: <MarketingVisual />,
    span: "lg:col-span-3",
  },
];

export function Pillars() {
  return (
    <section id="product" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionTag>What Base360 does</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
              Four capabilities.
              <br />
              <span className="gradient-text">One connected system.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed text-muted">
              Reach customers, run the team, and close — without stitching together
              five different tools.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-5">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06} className={p.span}>
              <div className="ring-glow group h-full rounded-3xl border border-line bg-ink-2/40 p-7 transition-colors duration-300 hover:bg-ink-2/70">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-white/[0.03] text-violet-soft transition-colors group-hover:text-cyan">
                    <p.icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-[13px] font-medium tracking-widest text-faint">
                    {p.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-fg">
                  {p.title}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-violet-soft/90">
                  {p.sub}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {p.body}
                </p>
                {p.visual}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
