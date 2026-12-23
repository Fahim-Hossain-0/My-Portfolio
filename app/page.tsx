import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import ScrollyExperience from "@/components/ScrollyExperience";
import Projects from "@/components/Projects";
import Capabilities from "@/components/Capabilities";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-obsidian text-[#f4f4f6]">
      <CustomCursor />
      <Navbar />

      {/* 500vh Sticky Canvas Scrollytelling Hero + Parallax Typography Overlay */}
      <ScrollyExperience />

      {/* Glass-morphism Case Studies Work Grid */}
      <Projects />

      {/* Craft, Disciplines & Stack Marquee */}
      <Capabilities />

      {/* Ambient Dark Contact CTA & Footer */}
      <ContactFooter />
    </main>
  );
}
