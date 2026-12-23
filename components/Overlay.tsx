"use client";

import { useEffect, useState } from "react";
import { MotionValue, motion, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO } from "@/lib/data";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  const [frameLabel, setFrameLabel] = useState("00");
  const frameCount = PORTFOLIO.sequence.frameCount;

  useEffect(() => {
    const unsubscribe = progress.on("change", (v) => {
      const idx = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(v * (frameCount - 1)))
      );
      setFrameLabel(String(idx).padStart(2, "0"));
    });
    return () => unsubscribe();
  }, [progress, frameCount]);

  // Section 1 (0% scroll) — Center Hero
  const s1Opacity = useTransform(progress, [0, 0.14, 0.23], [1, 1, 0]);
  const s1Y = useTransform(progress, [0, 0.23], [0, -78]);
  const s1Scale = useTransform(progress, [0, 0.23], [1, 0.96]);

  // Scroll cue fades immediately once user starts scrolling
  const cueOpacity = useTransform(progress, [0, 0.08], [1, 0]);
  const cueY = useTransform(progress, [0, 0.08], [0, 18]);

  // Section 2 (~30% scroll) — Left aligned (subject looks left!)
  const s2Opacity = useTransform(progress, [0.19, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const s2Y = useTransform(progress, [0.19, 0.34, 0.5], [58, 0, -58]);

  // Section 3 (~60% scroll) — Right aligned
  const s3Opacity = useTransform(progress, [0.49, 0.59, 0.72, 0.81], [0, 1, 1, 0]);
  const s3Y = useTransform(progress, [0.49, 0.64, 0.81], [62, 0, -62]);

  // Section 4 (~86%–100% scroll) — Transition beat into Selected Work
  const s4Opacity = useTransform(progress, [0.8, 0.9, 1], [0, 1, 1]);
  const s4Y = useTransform(progress, [0.8, 0.94], [42, 0]);

  // Vertical progress rail indicator
  const railScaleY = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none sticky top-0 h-screen w-full overflow-hidden">
      {/* Subtle floating frame readout & chapter progress rail (desktop) */}
      <div className="hidden md:flex absolute right-7 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 [writing-mode:vertical-rl]">
          {frameLabel} / {String(frameCount - 1).padStart(2, "0")}
        </span>
        <div className="relative h-28 w-[1.5px] overflow-hidden rounded-full bg-white/10">
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: "top" }}
            className="h-full w-full bg-gradient-to-b from-amberGlow via-white to-slateGlow"
          />
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-amberGlow/80 shadow-[0_0_10px_rgba(232,146,79,0.7)]" />
      </div>

      {/* SECTION 1 — 0% scroll (Center) */}
      <motion.section
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[14vh] md:pb-[16vh] px-6 text-center will-change-transform"
      >
        <div className="flex flex-col items-center gap-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
              {PORTFOLIO.availability}
            </span>
          </div>

          <h1 className="text-[clamp(2.85rem,7.2vw,6.4rem)] font-medium tracking-[-0.045em] leading-[0.94] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
            {PORTFOLIO.name}
            <span className="text-amberGlow">.</span>
          </h1>

          <p className="text-[clamp(1.05rem,2vw,1.5rem)] font-light tracking-[0.02em] text-editorial-gradient">
            {PORTFOLIO.role}.
          </p>
        </div>
      </motion.section>

      {/* Bottom Scroll Cue */}
      <motion.div
        style={{ opacity: cueOpacity, y: cueY }}
        className="absolute inset-x-0 bottom-7 flex flex-col items-center justify-center gap-2 will-change-transform"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/50">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1"
        >
          <span className="h-1.5 w-1 rounded-full bg-amberGlow" />
        </motion.div>
      </motion.div>

      {/* SECTION 2 — 30% scroll (Left aligned) */}
      <motion.section
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-0 flex items-center justify-start px-6 md:px-14 lg:px-24 will-change-transform"
      >
        <div className="max-w-xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-amberGlow">
              01
            </span>
            <span className="h-px w-10 bg-amberGlow/50" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
              Philosophy
            </span>
          </div>

          <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium tracking-[-0.035em] leading-[1.02] text-white drop-shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
            I build digital
            <br />
            <span className="text-editorial-gradient">experiences.</span>
          </h2>

          <p className="mt-5 max-w-md text-[15px] md:text-base font-light leading-relaxed text-white/65">
            From scroll-driven narratives to responsive product interfaces — every
            frame, transition, and millisecond is sculpted intentionally.
          </p>
        </div>
      </motion.section>

      {/* SECTION 3 — 60% scroll (Right aligned) */}
      <motion.section
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-0 flex items-center justify-end px-6 md:px-14 lg:px-24 will-change-transform"
      >
        <div className="max-w-xl text-right flex flex-col items-end">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
              Craft
            </span>
            <span className="h-px w-10 bg-slateGlow/60" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7cb8dc]">
              02
            </span>
          </div>

          <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium tracking-[-0.035em] leading-[1.02] text-white drop-shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
            Bridging design
            <br />
            <span className="text-white/60">and </span>
            <span className="text-editorial-gradient">engineering.</span>
          </h2>

          <p className="mt-5 max-w-md text-[15px] md:text-base font-light leading-relaxed text-white/65">
            Merging editorial art direction with strict TypeScript architecture,
            GPU-accelerated motion, and zero-compromise performance.
          </p>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            {["Next.js 14", "Framer Motion", "Canvas 2D", "WebGL"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 4 — Outro beat leading directly into Selected Work */}
      <motion.section
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[12vh] px-6 text-center will-change-transform"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
            Chapter 03
          </span>
          <h3 className="text-[clamp(1.6rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-white">
            Selected Works
          </h3>
          <a
            href="#projects"
            className="pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-5 py-2.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur-xl transition-all duration-300 hover:border-amberGlow/50 hover:bg-amberGlow/10"
          >
            <span>Explore Case Studies</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 text-amberGlow" />
          </a>
        </div>
      </motion.section>
    </div>
  );
}
