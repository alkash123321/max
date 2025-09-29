import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { Space_Grotesk } from "next/font/google"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"], // Removed cyrillic as it's not supported
  variable: "--font-space-grotesk",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin", "cyrillic"], // Keep cyrillic for Inter as it supports it
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Максим - Вокальный педагог | Уроки вокала в Москве",
  description:
    "Профессиональные уроки вокала для начинающих и опытных певцов. Индивидуальный подход, современные методики, результат с первого занятия.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`font-sans ${spaceGrotesk.variable} ${inter.variable} antialiased`}>
        <ThemeProvider defaultTheme="dark">
          <Suspense fallback={null}>{children}</Suspense>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}