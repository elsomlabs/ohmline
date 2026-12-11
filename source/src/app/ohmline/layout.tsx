import type { Metadata } from "next";
import { Geist, Geist_Mono, Red_Hat_Display, Unbounded } from "next/font/google";

const chunky = Red_Hat_Display({ subsets: ["latin"], weight: ["700", "800"], variable: "--o-font-chunky", display: "swap" });
const text = Geist({ subsets: ["latin"], variable: "--o-font-text", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--o-font-mono", display: "swap" });
const brand = Unbounded({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--o-font-brand", display: "swap" });

export const metadata: Metadata = {
  title: "Ohmline | Second life for industrial batteries",
  description:
    "Ohmline collects, grades and redeploys retired EV and industrial batteries. A design concept; Ohmline is a fictional company.",
  robots: { index: false, follow: false },
};

export default function OhmlineLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${chunky.variable} ${text.variable} ${mono.variable} ${brand.variable}`}>{children}</div>;
}

