import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aryankushwaha.dev'),
  title: "Aryan Kushwaha | CSE × AI/ML × Full-Stack Developer",
  description: "Computer Science & Engineering student at Laxmi Institute of Technology (9.85 Sem 4 SPI) specializing in AI/ML systems, multi-agent architectures, and scalable full-stack development.",
  keywords: [
    "Aryan Kushwaha",
    "Portfolio",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Computer Science",
    "Laxmi Institute of Technology",
    "AI Study Sculptor",
    "Smart Store Navigator",
    "Jarvis Desktop Assistant",
    "Next.js",
    "React",
    "Three.js",
    "Python",
    "PyTorch"
  ],
  authors: [{ name: "Aryan Kushwaha", url: "https://github.com/AlgoSculptor629" }],
  creator: "Aryan Kushwaha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryankushwaha.dev",
    title: "Aryan Kushwaha | CSE × AI/ML × Full-Stack Developer",
    description: "Building intelligent systems and shipping them as real products. Explore AI applications, multi-agent architectures, and verified academic milestones.",
    siteName: "Aryan Kushwaha Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aryan Kushwaha Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Kushwaha | CSE × AI/ML × Full-Stack Developer",
    description: "Building intelligent systems and shipping them as real products.",
    creator: "@AryanKushwaha",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans bg-[#050608] text-[#EDEDED] antialiased selection:bg-cyan-500/20 selection:text-cyan-300 min-h-screen relative`}
      >
        <div className="fixed inset-0 cyber-grid-bg pointer-events-none opacity-40 z-0" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
