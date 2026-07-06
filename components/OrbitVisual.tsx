"use client";

import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  MetaIcon,
  SmsIcon,
} from "./BrandIcons";
import type { ReactNode } from "react";

type OrbNode = {
  icon: ReactNode;
  label: string;
  color: string;
};

const ring1: OrbNode[] = [
  { icon: <TikTokIcon className="h-5 w-5" />, label: "TikTok", color: "#ffffff" },
  { icon: <InstagramIcon className="h-5 w-5" />, label: "Instagram", color: "#e879f9" },
  { icon: <WhatsAppIcon className="h-5 w-5" />, label: "WhatsApp", color: "#34e0a1" },
];

const ring2: OrbNode[] = [
  { icon: <MetaIcon className="h-5 w-5" />, label: "Meta", color: "#60a5fa" },
  { icon: <Phone className="h-[18px] w-[18px]" />, label: "Calls", color: "#ffb545" },
  { icon: <SmsIcon className="h-5 w-5" />, label: "SMS", color: "#22d3ee" },
  { icon: <Mail className="h-[18px] w-[18px]" />, label: "Email", color: "#a385ff" },
];

function OrbitRing({
  size,
  nodes,
  duration,
  reverse = false,
}: {
  size: number;
  nodes: OrbNode[];
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div
      className="absolute left-1/2 top-1/2 rounded-full border border-line"
      style={{
        width: size,
        height: size,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          animation: `${reverse ? "spin-reverse" : "spin-slow"} ${duration}s linear infinite`,
        }}
      >
        {nodes.map((node, i) => {
          const angle = (360 / nodes.length) * i;
          return (
            <div
              key={node.label}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateX(${size / 2}px) rotate(-${angle}deg)`,
              }}
            >
              {/* counter-rotate so the chip stays upright */}
              <div
                style={{
                  animation: `${reverse ? "spin-slow" : "spin-reverse"} ${duration}s linear infinite`,
                }}
              >
                <div className="group relative grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-line-strong bg-ink-2/90 backdrop-blur-sm shadow-[0_8px_24px_-10px_rgba(0,0,0,0.8)]">
                  <span style={{ color: node.color }}>{node.icon}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OrbitVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      {/* soft glow */}
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[90px]" />

      {/* orbit rings */}
      <OrbitRing size={520} nodes={ring2} duration={44} reverse />
      <OrbitRing size={340} nodes={ring1} duration={30} />

      {/* dashed decorative ring */}
      <div
        className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line"
        style={{ animation: "spin-slow 90s linear infinite" }}
      />

      {/* central hub */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center"
      >
        <span className="absolute inset-0 rounded-[28px] brand-gradient opacity-90 blur-[2px]" />
        <span className="absolute inset-[3px] rounded-[26px] bg-ink-2" />
        <span
          className="absolute -inset-2 rounded-[34px] border border-violet/40"
          style={{ animation: "pulse-ring 3.4s ease-out infinite" }}
        />
        <div className="relative z-10 text-center">
          <div className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted">
            One
          </div>
          <div className="text-2xl font-semibold gradient-text font-display leading-tight">
            System
          </div>
        </div>
      </motion.div>
    </div>
  );
}
