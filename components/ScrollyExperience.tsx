"use client";

import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";

/**
 * Coordinates the 500vh sticky scroll container, pairing the HTML5 Canvas
 * image-sequence scrubber with the frame-locked parallax typography overlay.
 */
export default function ScrollyExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Inertial spring smooths discrete mouse-wheel notches into cinematic scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.45,
    restDelta: 0.0005,
  });

  return (
    <section
      id="story"
      ref={containerRef}
      aria-label="Scroll-driven introduction"
      className="relative h-[500vh] w-full bg-obsidian"
    >
      <ScrollyCanvas progress={smoothProgress} />
      {/* Absolute wrapper spans full 500vh so sticky Overlay exits naturally with the canvas */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <Overlay progress={smoothProgress} />
      </div>
    </section>
  );
}
