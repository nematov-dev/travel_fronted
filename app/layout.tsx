import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { ClientLayout } from "@/components/client-layout"

import "./globals.css"

const _inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "UzTravel - Discover the Heart of the Silk Road",
  description:
    "Explore Uzbekistan's ancient cities, vibrant bazaars, and timeless architecture. Your premium travel companion for Central Asia's greatest treasures.",
}

export const viewport: Viewport = {
  themeColor: "#0e9191",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
