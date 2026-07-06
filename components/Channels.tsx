"use client";

import { Container, Reveal, SectionTag } from "./ui";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  MetaIcon,
  SmsIcon,
} from "./BrandIcons";
import { Phone, Mail, Globe, MessagesSquare } from "lucide-react";
import type { ReactNode } from "react";

const channels: { icon: ReactNode; label: string; color: string }[] = [
  { icon: <TikTokIcon className="h-6 w-6" />, label: "TikTok", color: "#ffffff" },
  { icon: <InstagramIcon className="h-6 w-6" />, label: "Instagram", color: "#e879f9" },
  { icon: <MetaIcon className="h-6 w-6" />, label: "Meta", color: "#60a5fa" },
  { icon: <WhatsAppIcon className="h-6 w-6" />, label: "WhatsApp", color: "#34e0a1" },
  { icon: <SmsIcon className="h-6 w-6" />, label: "SMS", color: "#22d3ee" },
  { icon: <Phone className="h-6 w-6" />, label: "Voice calls", color: "#ffb545" },
  { icon: <Mail className="h-6 w-6" />, label: "Email", color: "#a385ff" },
  { icon: <Globe className="h-6 w-6" />, label: "Website", color: "#f4f5fb" },
];

export function Channels() {
  return (
    <section id="channels" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <SectionTag>Every channel</SectionTag>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-md font-display text-[34px] font-semibold leading-[1.1] tracking-tight sm:text-[42px]">
                Connect once.
                <br />
                <span className="gradient-text">Reply from everywhere.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-muted">
                Plug in your channels in minutes. From that moment, every comment,
                DM, message, and call lands in one place — and you can reply without
                logging into a single social platform.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-ink-2/40 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl brand-gradient">
                  <MessagesSquare className="h-5 w-5 text-white" />
                </span>
                <p className="text-[14px] text-muted">
                  <span className="font-semibold text-fg">2-minute setup.</span>{" "}
                  No engineering required — connect with a click.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {channels.map((c) => (
                <div
                  key={c.label}
                  className="ring-glow group flex flex-col items-center gap-3 rounded-2xl border border-line bg-ink-2/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-ink-2/70"
                >
                  <span
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-white/[0.03] transition-transform duration-300 group-hover:scale-110"
                    style={{ color: c.color }}
                  >
                    {c.icon}
                  </span>
                  <span className="text-[13px] font-medium text-muted">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
