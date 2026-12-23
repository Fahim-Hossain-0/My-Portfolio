"use client";

import { motion } from "framer-motion";
import { CAPABILITIES, TECH_STACK } from "@/lib/data";

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative w-full bg-obsidian py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-amberGlow">
              Disciplines
            </span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-medium tracking-[-0.035em] leading-[1.06] text-white">
              Where craft meets <span className="text-editorial-gradient">precision.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-white/55">
            Partnering with founders, studios, and product teams to ship
            unforgettable web experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group glass-surface relative flex flex-col justify-between rounded-[22px] p-6 transition-all duration-500 hover:border-white/15"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs text-white/35 transition-colors group-hover:text-amberGlow">
                    {item.number}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition-colors group-hover:bg-amberGlow" />
                </div>
                <h3 className="text-lg font-medium tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white/55">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle endless discipline ticker */}
      <div className="relative mt-24 border-y border-white/[0.06] py-5 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-obsidian to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-obsidian to-transparent"
        />
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <div key={`${tech}-${idx}`} className="flex items-center gap-10">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-white/35">
                {tech}
              </span>
              <span className="h-1 w-1 rounded-full bg-amberGlow/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
