export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  accentSoft: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  highlights: string[];
  liveUrl: string;
}

export const PORTFOLIO = {
  monogram: "FH",
  name: "Fahim Hossain",
  role: "Creative Developer",
  location: "Dhaka, Bangladesh — Working Worldwide",
  availability: "Available for select projects",
  email: "hello@fahimhossain.dev",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Read.cv", href: "https://read.cv" },
  ],
  sequence: {
    basePath: "/sequence/frame_",
    extension: ".webp",
    frameCount: 95,
    padLength: 3,
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "aether-spatial",
    index: "01",
    title: "Aether Spatial OS",
    category: "Spatial UI · WebGL",
    year: "2026",
    tagline: "A browser-native spatial canvas engineered for 120fps glass physics and zero-latency gesturing.",
    description:
      "Designed and engineered a spatial operating interface for next-generation creative teams. Combining custom GLSL glass refraction shaders with deterministic Framer Motion spring choreography, Aether turns complex node workflows into calm, tactile depth.",
    image: "/images/project-aether.jpg",
    accent: "#e8924f",
    accentSoft: "rgba(232, 146, 79, 0.16)",
    metrics: [
      { label: "Frame Rate", value: "120 fps" },
      { label: "Bundle Core", value: "38 kB" },
      { label: "Interaction Latency", value: "< 8 ms" },
    ],
    stack: ["Next.js 14", "TypeScript", "Three.js", "GLSL", "Framer Motion"],
    highlights: [
      "Custom instanced frosted-glass shader pipeline with real-time chromatic edge tinting.",
      "Zero-re-render pointer physics loop driven via MotionValues and requestAnimationFrame.",
      "Accessible keyboard spatial navigation with automatic reduced-motion fallback.",
    ],
    liveUrl: "#contact",
  },
  {
    id: "obsidian-audio",
    index: "02",
    title: "Obsidian Audio Engine",
    category: "Interactive Audio · Canvas",
    year: "2026",
    tagline: "Real-time acoustic topography and tactile modular synthesis running directly in the browser.",
    description:
      "An audiovisual instrument crafted for sound designers and electronic composers. Real-time FFT frequency bins sculpt thousands of metallic ribbon harmonics inside an HTML5 Canvas / WebGL hybrid renderer synchronized tightly to Web Audio worklets.",
    image: "/images/project-obsidian.jpg",
    accent: "#d9823f",
    accentSoft: "rgba(217, 130, 63, 0.16)",
    metrics: [
      { label: "Audio Latency", value: "4.2 ms" },
      { label: "Ribbon Vertices", value: "64k" },
      { label: "Community Patches", value: "1.8k+" },
    ],
    stack: ["Web Audio API", "HTML5 Canvas", "React", "Rust / WASM", "Tailwind"],
    highlights: [
      "Off-main-thread DSP processing using AudioWorklet and compiled Rust oscillators.",
      "Smooth copper-and-obsidian waveform interpolation scaled dynamically for DPR screens.",
      "Preset sharing encoded directly into compact URL hashes with zero backend state.",
    ],
    liveUrl: "#contact",
  },
  {
    id: "chronos-web",
    index: "03",
    title: "Chronos Architectural Web",
    category: "Scrollytelling · Editorial",
    year: "2025",
    tagline: "A museum-grade digital monograph blending brutalist monoliths with fluid scroll choreography.",
    description:
      "Created for a Zurich architectural collective celebrating concrete, smoked glass, and natural shadow. Every chapter unfolds through pinned scroll sequences, calibrated typographic pacing, and subtle atmospheric light shifts that echo physical gallery spaces.",
    image: "/images/project-chronos.jpg",
    accent: "#5a94b8",
    accentSoft: "rgba(90, 148, 184, 0.16)",
    metrics: [
      { label: "Avg. Session", value: "4m 18s" },
      { label: "Lighthouse Perf", value: "99 / 100" },
      { label: "Recognition", value: "SOTD" },
    ],
    stack: ["Next.js", "Framer Motion", "TypeScript", "GSAP Scroll", "Edge CDN"],
    highlights: [
      "Progressive WebP frame preloading guaranteeing zero flicker across desktop and mobile.",
      "Fluid editorial typography scale with calibrated optical letter-spacing.",
      "Sub-second Largest Contentful Paint using prioritized hero sequence decoding.",
    ],
    liveUrl: "#contact",
  },
  {
    id: "kinetix-system",
    index: "04",
    title: "Kinetix Design System",
    category: "Design Engineering · Tokens",
    year: "2025",
    tagline: "A dark-first motion and component architecture powering 14 flagship product surfaces.",
    description:
      "Engineered a complete multi-brand design system centered on motion primitives rather than static CSS transitions. From spring-damped drawers and magnetic buttons to hairline glass surfaces, Kinetix aligns design craft and production engineering in one source of truth.",
    image: "/images/project-kinetix.jpg",
    accent: "#6ea5c7",
    accentSoft: "rgba(110, 165, 199, 0.16)",
    metrics: [
      { label: "Components", value: "68" },
      { label: "Ship Velocity", value: "2.4×" },
      { label: "WCAG Audit", value: "AA+" },
    ],
    stack: ["TypeScript", "React 18", "Tailwind CSS", "Radix UI", "Storybook"],
    highlights: [
      "Unified motion token architecture with calibrated spring mass, stiffness, and damping.",
      "Automated visual regression snapshots across dark obsidian and high-contrast themes.",
      "Tree-shakeable ESM exports with full keyboard focus rings and ARIA semantics.",
    ],
    liveUrl: "#contact",
  },
];

export const CAPABILITIES = [
  {
    number: "01",
    title: "Creative Engineering",
    description:
      "Translating ambitious art direction into fluid, production-grade Next.js & TypeScript experiences tuned for 60–120fps.",
    tags: ["Next.js", "TypeScript", "React"],
  },
  {
    number: "02",
    title: "Scroll & Motion Choreography",
    description:
      "Cinematic frame scrubbing, inertial spring physics, and scroll-linked parallax built with Framer Motion and HTML5 Canvas.",
    tags: ["Framer Motion", "Canvas 2D", "WebGL"],
  },
  {
    number: "03",
    title: "Design Systems & Craft",
    description:
      "Dark-first UI libraries, tactile glass surfaces, micro-interaction tokens, and razor-sharp typographic hierarchies.",
    tags: ["Tailwind CSS", "Figma", "Radix"],
  },
  {
    number: "04",
    title: "Performance Architecture",
    description:
      "Obsessive attention to frame preloading, GPU-composited transforms, DPR canvas scaling, and Core Web Vitals.",
    tags: ["Optimization", "Edge", "A11y"],
  },
];

export const TECH_STACK = [
  "Next.js 14",
  "TypeScript",
  "Framer Motion",
  "HTML5 Canvas",
  "Three.js",
  "GLSL Shaders",
  "Tailwind CSS",
  "Web Audio API",
  "Design Systems",
  "Creative Direction",
];
