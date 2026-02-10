"use client"

import type { ReactNode } from "react"
import { LocaleProvider } from "@/lib/locale-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AITravelBuddy } from "@/components/ai-travel-buddy"

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <Navigation />
      {children}
      <Footer />
      <AITravelBuddy />
    </LocaleProvider>
  )
}
