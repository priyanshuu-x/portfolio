import type { Metadata } from "next";
import { Sarpanch, Hind } from "next/font/google";
import "./globals.css";
import MarigoldTrail from "@/components/motion/MarigoldTrail";

// Both families come from the Indian Type Foundry and carry Latin and Devanagari,
// so English and Hindi lettering sit together without a third typeface.
const sarpanch = Sarpanch({ weight: ["700", "800", "900"], subsets: ["latin", "devanagari"], variable: "--font-sarpanch", display: "swap" });
const hind = Hind({ weight: ["400", "500", "600", "700"], subsets: ["latin", "devanagari"], variable: "--font-hind", display: "swap" });

export const metadata: Metadata = {
  title: "Priyanshu Singh, AI engineer",
  description: "Priyanshu Singh builds AI agents that can't be talked into doing something stupid: multi-agent RAG, MCP tool-calling, guardrails and evals.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sarpanch.variable} ${hind.variable}`}>
      <body>
        {children}
        {/* sits above the sticky header, under the paper grain */}
        <MarigoldTrail />
      </body>
    </html>
  );
}
