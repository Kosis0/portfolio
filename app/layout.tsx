import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { ThemeProvider } from "@/components/theme-provider"
import { portfolioData } from "@/data/portfolio-data"
import "./globals.css"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const canonicalUrl = portfolioData.contactInfo.portfolioUrl

export const viewport: Viewport = {
  colorScheme: "light dark",
}

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: {
    default: "Kosi Udeh — Software Engineer",
    template: "%s — Kosi Udeh",
  },
  description:
    "Kosi Udeh (Udeh Kosisochukwu Emmanuel). Software engineer building across Rust/WASM, TypeScript, Next.js, Python FastAPI, and PostgreSQL. Frontend Lead for NACOS ABUAD Attendance and SWE Intern at Gokly Oil & Gas.",
  keywords: [
    "Kosi Udeh",
    "Udeh Kosisochukwu Emmanuel",
    "Software Engineer",
    "Full-Stack Engineer",
    "Systems Engineer",
    "Rust",
    "WebAssembly",
    "Tauri",
    "Next.js",
    "React 19",
    "TypeScript",
    "Python FastAPI",
    "PostgreSQL",
    "ABUAD",
  ],
  authors: [{ name: portfolioData.personalInfo.legalName, url: canonicalUrl }],
  icons: {
    icon: "/icon.svg",
  },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Kosi Udeh — Software Engineer",
    description:
      "Selected systems across Rust/WASM Edge-AI (KINESIS v3), realtime Supabase ERPs (MONOLITH), NACOS ABUAD Attendance, and multi-tenant web platforms.",
    url: canonicalUrl,
    siteName: "Kosi Udeh",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Kosi Udeh — Software Engineer",
    description:
      "Software engineer building across Rust/WASM, TypeScript, Python FastAPI, and PostgreSQL.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen overflow-x-clip bg-background text-foreground antialiased paper-grain">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
