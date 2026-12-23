import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fahim Hossain — Creative Developer",
  description:
    "Interactive scrollytelling portfolio of Fahim Hossain — Creative Developer crafting high-performance digital experiences, motion choreography, and design engineering.",
  openGraph: {
    title: "Fahim Hossain — Creative Developer",
    description:
      "Bridging design and engineering through cinematic motion and performant web interfaces.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="bg-obsidian text-[#f4f4f6] font-sans antialiased selection:bg-amberGlow/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
