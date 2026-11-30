import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import AmbientBackground from "@/components/AmbientBackground";
import CardSpotlight from "@/components/CardSpotlight";
import "./globals.css";

export const metadata: Metadata = {
  title: "BUILD TECH | Full-Stack Development & Tech Consulting",
  description:
    "Desarrollo full-stack, automatización legal y soluciones geoespaciales con inteligencia artificial. Conoce CatIA, Sentinela y más proyectos.",
  keywords: [
    "full-stack developer",
    "automatización",
    "geoespacial",
    "inteligencia artificial",
    "Next.js",
    "catastro",
  ],
  openGraph: {
    title: "BUILD TECH | Full-Stack Development & Tech Consulting",
    description:
      "Desarrollo full-stack, automatización legal y soluciones geoespaciales con inteligencia artificial.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased font-sans">
        <AmbientBackground />
        <CardSpotlight />
        {children}
      </body>
    </html>
  );
}
