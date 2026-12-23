"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/lib/data";

const NAV_ITEMS = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#projects" },
  { label: "Craft", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-center px-4 pt-5 md:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-5 ${
          scrolled
            ? "border-white/12 bg-obsidian/70 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-white/[0.06] bg-black/20 backdrop-blur-md"
        }`}
      >
        <a
          href="#story"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-mono text-[11px] font-medium text-amberGlow transition-colors group-hover:border-amberGlow/50 group-hover:bg-amberGlow/15">
            {PORTFOLIO.monogram}
          </span>
          <span className="hidden sm:inline-block tracking-[-0.01em] text-white/90 group-hover:text-white transition-colors">
            {PORTFOLIO.name}
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-normal text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="group inline-flex items-center gap-1.5 rounded-full border border-amberGlow/35 bg-amberGlow/10 px-3.5 py-1.5 text-xs font-medium text-[#ffdfc4] transition-all duration-300 hover:border-amberGlow/70 hover:bg-amberGlow/20"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </motion.header>
  );
}
