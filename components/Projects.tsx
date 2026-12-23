"use client";

import { useState, useRef, MouseEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Sparkles, CheckCircle2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/lib/data";

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay: (index % 2) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-cursor="hover"
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-3 text-left backdrop-blur-xl transition-all duration-500 hover:border-white/[0.18] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amberGlow/60"
    >
      {/* Dynamic cursor-tracking ambient spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, ${project.accentSoft}, transparent 60%)`,
        }}
      />

      {/* Image Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0b0d12]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60"
        />

        {/* Top floating badges */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-md">
            {project.index} · {project.year}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/85 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-amberGlow/60 group-hover:bg-amberGlow/20 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Bottom quick metric ribbon */}
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 opacity-90">
          {project.metrics.slice(0, 2).map((m) => (
            <div
              key={m.label}
              className="rounded-full border border-white/10 bg-black/55 px-3 py-1 backdrop-blur-md"
            >
              <span className="font-mono text-[10px] text-white/50">{m.label}: </span>
              <span className="font-mono text-[10px] font-medium text-white/95">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Content */}
      <div className="relative flex flex-1 flex-col justify-between gap-5 px-3 pb-4 pt-6">
        <div>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.24em]"
            style={{ color: project.accent }}
          >
            {project.category}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-white transition-colors group-hover:text-white">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-white/60">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/60"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors group-hover:text-amberGlow">
            View Case Study
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative w-full bg-obsidian py-28 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Atmospheric subtle background glow separating scroll hero & case studies */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-amberGlow/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[480px] w-[480px] rounded-full bg-slateGlow/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 md:mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <Sparkles className="h-3.5 w-3.5 text-amberGlow" />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/55">
                Selected Archive · 2025—2026
              </span>
            </div>
            <h2 className="text-[clamp(2.2rem,5vw,4.1rem)] font-medium tracking-[-0.04em] leading-[1.02] text-white">
              Featured <span className="text-editorial-gradient">Case Studies</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm md:text-[15px] font-light leading-relaxed text-white/55">
            Four crafted digital products uniting real-time rendering, tactile
            motion systems, and high-craft frontend engineering.
          </p>
        </motion.div>

        {/* Glass-morphism 2-Column Case Study Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg md:p-8"
          >
            <motion.div
              key="modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/12 bg-[#0b0d12]/95 shadow-[0_32px_90px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur-md transition-colors hover:border-amberGlow/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="max-h-[88vh] overflow-y-auto">
                <div className="relative aspect-[16/8] w-full overflow-hidden">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/25 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.26em]"
                      style={{ color: selected.accent }}
                    >
                      {selected.index} · {selected.category} · {selected.year}
                    </span>
                    <h3
                      id="case-study-title"
                      className="mt-1.5 text-3xl font-medium tracking-[-0.03em] text-white md:text-4xl"
                    >
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-6 p-6 md:p-8">
                  <p className="text-[15px] font-light leading-relaxed text-white/75">
                    {selected.description}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                    {selected.metrics.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="text-lg md:text-2xl font-medium tracking-tight text-white">
                          {metric.value}
                        </div>
                        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Engineering Highlights */}
                  <div>
                    <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                      Key Engineering Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {selected.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm font-light text-white/75"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: selected.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Action */}
                  <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      {selected.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={selected.liveUrl}
                      onClick={() => setSelected(null)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-amberGlow/45 bg-amberGlow/15 px-5 py-2.5 text-xs font-medium text-[#ffe3ca] transition-all hover:border-amberGlow hover:bg-amberGlow/25"
                    >
                      <span>Discuss Similar Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
