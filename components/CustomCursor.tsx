"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], [data-cursor='hover']")
      );
      setHovering(isInteractive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.85 : 1,
          opacity: visible ? (hovering ? 0.9 : 0.45) : 0,
          borderColor: hovering
            ? "rgba(232, 146, 79, 0.75)"
            : "rgba(255, 255, 255, 0.35)",
          backgroundColor: hovering
            ? "rgba(232, 146, 79, 0.08)"
            : "rgba(255, 255, 255, 0)",
        }}
        transition={{ duration: 0.2 }}
        className="fixed -ml-4 -mt-4 h-8 w-8 rounded-full border will-change-transform"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: hovering ? 0.5 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="fixed -ml-1 -mt-1 h-2 w-2 rounded-full bg-amberGlow shadow-[0_0_12px_rgba(232,146,79,0.85)] will-change-transform"
      />
    </div>
  );
}
