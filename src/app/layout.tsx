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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://aryankushwaha.dev/#person',
      name: 'Aryan Kushwaha',
      url: 'https://aryankushwaha.dev',
      sameAs: [
        'https://github.com/AlgoSculptor629',
        'https://www.linkedin.com/in/aryan-kushwa-tech/'
      ],
      jobTitle: 'AI Systems & Full-Stack Engineering Student',
      description: 'CSE undergraduate specializing in multi-agent LLM systems, real-time distributed architecture, and production-grade full-stack engineering. 9.85 SPI (Semester 4).',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Laxmi Institute of Technology, Vapi'
      },
      knowsAbout: [
        'Artificial Intelligence', 'Machine Learning', 'Multi-Agent Systems',
        'LangChain', 'PyTorch', 'FastAPI', 'React', 'Next.js',
        'PostgreSQL', 'WebSockets', 'System Architecture'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': 'https://aryankushwaha.dev/#website',
      url: 'https://aryankushwaha.dev',
      name: 'Aryan Kushwaha — AI Systems & Full-Stack Portfolio',
      description: 'Portfolio of Aryan Kushwaha — CSE × AI/ML × Full-Stack engineering student with 9.85 SPI, 4 shipped production systems, and FAANG-targeted internship focus.',
      author: { '@id': 'https://aryankushwaha.dev/#person' }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL('https://aryankushwaha.dev'),
  title: "Aryan Kushwaha | AI Systems × Full-Stack Engineering",
  description: "CSE undergraduate (9.85 SPI) building production-grade multi-agent AI systems and low-latency full-stack architectures. Targeting FAANG AI/ML internships for Summer 2025/2026.",
  keywords: [
    "Aryan Kushwaha",
    "AI/ML Engineer Portfolio",
    "Multi-Agent Systems",
    "LangChain Developer",
    "FAANG Intern",
    "Full-Stack AI Developer",
    "9.85 SPI",
    "Laxmi Institute of Technology",
    "AEGIS Disaster Response",
    "Jarvis Desktop Assistant",
    "AI Study Sculptor",
    "Next.js", "React", "Python", "PyTorch", "FastAPI"
  ],
  authors: [{ name: "Aryan Kushwaha", url: "https://github.com/AlgoSculptor629" }],
  creator: "Aryan Kushwaha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryankushwaha.dev",
    title: "Aryan Kushwaha | AI Systems × Full-Stack Engineering Portfolio",
    description: "Building production-grade AI applications and low-latency systems. 4 shipped architectures. 9.85 SPI peak. Targeting FAANG AI/ML internships.",
    siteName: "Aryan Kushwaha Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aryan Kushwaha — AI Systems & Full-Stack Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Kushwaha | AI Systems × Full-Stack Engineering",
    description: "Building production-grade AI applications and low-latency systems. 9.85 SPI. Targeting FAANG internships.",
    creator: "@AryanKushwaha",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
