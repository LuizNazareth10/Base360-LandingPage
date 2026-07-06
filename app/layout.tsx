import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Base360 — One system for every conversation",
  description:
    "Base360 unifies every comment, DM, and channel into one system, automates the work with AI agents, and turns every conversation into a tracked lead.",
  keywords: [
    "unified inbox",
    "AI agents",
    "CRM",
    "social comments",
    "B2C communication",
    "lead capture",
    "Base360",
  ],
  openGraph: {
    title: "Base360 — One system for every conversation",
    description:
      "Every conversation, every channel, every lead — in one system.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
