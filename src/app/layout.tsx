import type { Metadata } from "next";
import { Outfit, DM_Sans, Space_Grotesk, Playfair_Display, IBM_Plex_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import "./globals.css";


const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-sigma-ecru-t3blzakbrl.vercel.app"),
  title: "Prem Borde | AI & Full-Stack Developer",
  description:
    "Portfolio of Prem Borde — AI & Full-Stack Developer from Pune, India. Specialising in React, Next.js, FastAPI, LangGraph, Gemini AI, RAG pipelines, and DevOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${playfair.variable} ${ibmMono.variable} dark min-h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#050505] font-sans text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
