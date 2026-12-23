"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MotionValue, motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO } from "@/lib/data";

interface ScrollyCanvasProps {
  progress: MotionValue<number>;
  onReadyChange?: (ready: boolean) => void;
}

function getFramePath(index: number): string {
  const { basePath, extension, padLength } = PORTFOLIO.sequence;
  return `${basePath}${String(index).padStart(padLength, "0")}${extension}`;
}

/**
 * Draws an image onto a canvas using exact `object-fit: cover` math
 * with configurable focal bias (0 = top/left, 0.5 = center, 1 = bottom/right).
 */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  focalX = 0.5,
  focalY = 0.34
) {
  const imgW = img.naturalWidth;
  const imgH = img.naturalHeight;
  if (!imgW || !imgH || !canvasWidth || !canvasHeight) return;

  const imgRatio = imgW / imgH;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    // Viewport is wider than image: fit width, crop top/bottom
    drawW = canvasWidth;
    drawH = canvasWidth / imgRatio;
    offsetX = 0;
    offsetY = (canvasHeight - drawH) * focalY;
  } else {
    // Viewport is taller than image (mobile / portrait): fit height, crop sides
    drawH = canvasHeight;
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) * focalX;
    offsetY = 0;
  }

  // Slight overdraw margin prevents subpixel hairlines along viewport edges
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, offsetX - 1, offsetY - 1, drawW + 2, drawH + 2);
}

export default function ScrollyCanvas({
  progress,
  onReadyChange,
}: ScrollyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(-1);
  const viewportRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const frameCount = PORTFOLIO.sequence.frameCount;

  const findNearestLoaded = useCallback((targetIndex: number): HTMLImageElement | null => {
    const imgs = imagesRef.current;
    if (imgs[targetIndex]?.complete && imgs[targetIndex]!.naturalWidth > 0) {
      return imgs[targetIndex];
    }
    for (let delta = 1; delta < imgs.length; delta++) {
      const prev = imgs[targetIndex - delta];
      if (prev?.complete && prev.naturalWidth > 0) return prev;
      const next = imgs[targetIndex + delta];
      if (next?.complete && next.naturalWidth > 0) return next;
    }
    return null;
  }, []);

  const renderFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const { width, height } = viewportRef.current;
      if (!width || !height) return;

      const img = findNearestLoaded(index);
      if (!img) return;

      ctx.fillStyle = "#07080b";
      ctx.fillRect(0, 0, width, height);

      // Keep portrait face generously framed on narrow/mobile screens
      const isPortrait = height > width;
      const focalY = isPortrait ? 0.25 : 0.34;
      drawCoverImage(ctx, img, width, height, 0.5, focalY);
    },
    [findNearestLoaded]
  );

  // Resize canvas with crisp devicePixelRatio scaling
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    viewportRef.current = { width, height };
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const idx = currentFrameRef.current >= 0 ? currentFrameRef.current : 0;
    renderFrame(idx);
  }, [renderFrame]);

  // Preload all WebP frames in useEffect to guarantee zero flicker / white flash
  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(frameCount).fill(null);

    let loadedCount = 0;
    let markedReady = false;

    const finishReady = () => {
      if (cancelled || markedReady) return;
      markedReady = true;
      setIsReady(true);
      onReadyChange?.(true);
    };

    const onSingleSettled = (index: number, img: HTMLImageElement, ok: boolean) => {
      if (cancelled) return;
      if (ok) {
        imagesRef.current[index] = img;
        // Draw frame 0 immediately once ready
        if (index === 0 || currentFrameRef.current === -1) {
          currentFrameRef.current = 0;
          renderFrame(0);
        } else if (index === currentFrameRef.current) {
          renderFrame(index);
        }
      }
      loadedCount += 1;
      const pct = Math.round((loadedCount / frameCount) * 100);
      setLoadProgress(pct);

      // Reveal smoothly as soon as hero frame + initial buffer are decoded
      if ((index === 0 && ok && loadedCount >= 8) || loadedCount >= 18) {
        finishReady();
      }
      if (loadedCount === frameCount) {
        finishReady();
      }
    };

    // Prioritize frame 0 first for instant LCP paint
    const loadFrame = (i: number) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => onSingleSettled(i, img, true);
      img.onerror = () => onSingleSettled(i, img, false);
      img.src = getFramePath(i);
    };

    loadFrame(0);
    for (let i = 1; i < frameCount; i++) {
      loadFrame(i);
    }

    // Safety fallback so UI never stalls even on slow networks
    const fallbackTimer = window.setTimeout(finishReady, 4500);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [frameCount, renderFrame, onReadyChange]);

  // Attach resize listener and draw initial frame
  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  // Subscribe to Framer Motion scroll progress and scrub canvas frames via rAF
  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const frameIndex = Math.min(
        frameCount - 1,
        Math.round(clamped * (frameCount - 1))
      );

      if (frameIndex === currentFrameRef.current) return;
      currentFrameRef.current = frameIndex;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(frameIndex);
        rafRef.current = null;
      });
    });

    return () => {
      unsubscribe();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [progress, frameCount, renderFrame]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian">
      {/* Primary HTML5 Canvas Sequence Renderer */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive portrait sequence controlled by scrolling"
        className="block h-full w-full will-change-transform"
      />

      {/* Seamless edge vignette blending canvas directly into #07080b */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 72% at 50% 42%, rgba(7,8,11,0) 42%, rgba(7,8,11,0.55) 78%, rgba(7,8,11,0.96) 100%)",
        }}
      />

      {/* Top & bottom cinematic scrims for razor-sharp typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-obsidian/80 via-obsidian/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent"
      />

      {/* Subtle warm amber & cool slate ambient wash matching studio portrait lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at 14% 72%, rgba(232,146,79,0.22) 0%, transparent 45%), radial-gradient(circle at 88% 24%, rgba(77,134,171,0.22) 0%, transparent 46%)",
        }}
      />

      {/* Fine subtle film grain softens upscaled 16:9 sequence gracefully */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
      />

      {/* Sleek obsidian preload curtain until initial buffer is ready */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-white/50">
                Initializing Sequence
              </span>
              <div className="relative h-[1px] w-56 overflow-hidden bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-amberGlow via-amber-200 to-slateGlow"
                  animate={{ width: `${Math.max(4, loadProgress)}%` }}
                  transition={{ ease: "easeOut", duration: 0.25 }}
                />
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-white/70">
                <span>{String(loadProgress).padStart(2, "0")}%</span>
                <span className="text-white/25">/</span>
                <span className="text-white/40">{frameCount} FRAMES</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
