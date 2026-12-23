"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PORTFOLIO } from "@/lib/data";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-obsidian px-6 pb-12 pt-28 md:px-12 lg:px-20"
    >
      {/* Ambient studio glow mirroring hero lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[780px] -translate-x-1/2 rounded-full opacity-40 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(232,146,79,0.28), transparent 55%), radial-gradient(circle at 70% 50%, rgba(90,148,184,0.26), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-surface relative overflow-hidden rounded-[32px] p-8 md:p-14 lg:p-20 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-amberGlow animate-pulse" />
            Open for Collaborations
          </span>

          <h2 className="mx-auto mt-7 max-w-3xl text-[clamp(2.2rem,5.4vw,4.5rem)] font-medium tracking-[-0.04em] leading-[1.03] text-white">
            Let&apos;s craft something{" "}
            <span className="text-editorial-gradient">unforgettable.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-[15px] font-light leading-relaxed text-white/60">
            Have a bold product launch, interactive brand story, or ambitious
            design system in mind? I&apos;d love to hear what you&apos;re building.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PORTFOLIO.email}`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-obsidian transition-all duration-300 hover:bg-[#ffe1c6] hover:shadow-[0_0_40px_rgba(232,146,79,0.35)]"
            >
              <Mail className="h-4 w-4" />
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono text-xs text-white/80 backdrop-blur-md transition-all duration-300 hover:border-amberGlow/50 hover:bg-amberGlow/10 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-amberGlow" />
                  <span>{PORTFOLIO.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Bottom Legal & Social Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/[0.07] pt-8 text-xs text-white/45 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="text-white/75 font-medium">{PORTFOLIO.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
              {PORTFOLIO.location}
            </span>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-6">
            {PORTFOLIO.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-amberGlow"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>

          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
            © 2026 · Built with Next.js &amp; Canvas
          </span>
        </div>
      </div>
    </footer>
  );
}
