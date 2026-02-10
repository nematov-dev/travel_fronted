"use client"

import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { DestinationsPreview } from "@/components/destinations-preview"
import { FAQSection } from "@/components/faq-section"

export default function Page() {
  return (
    <>
      <HeroSection />
      <DestinationsPreview />
      <AboutSection />
      <FAQSection />
    </>
  )
}
