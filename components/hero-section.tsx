"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useLocale } from "@/lib/locale-context"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, MapPin, Users } from "lucide-react"

const heroImages = [
  "/images/hero-samarkand.jpg",
  "/images/bukhara.jpg",
  "/images/khiva.jpg",
]

export function HeroSection() {
  const { t } = useLocale()
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Images */}
      {heroImages.map((img, i) => (
        <div
          key={img}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === currentImage ? 1 : 0 }}
        >
          <Image
            src={img || "/placeholder.svg"}
            alt="Uzbekistan landscape"
            fill
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/80" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 text-center lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 backdrop-blur-sm">
          <Star className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-primary-foreground">
            #1 Travel Platform for Uzbekistan
          </span>
        </div>

        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-6xl lg:text-7xl text-balance">
          {t("hero.title")}
        </h1>

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
          {t("hero.subtitle")}
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link href="/explore">
            <Button
              size="lg"
              className="gap-2 bg-primary text-primary-foreground px-8 py-6 text-base font-semibold shadow-lg hover:bg-primary/90"
            >
              {t("hero.cta")}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <a href="#about">
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent px-8 py-6 text-base text-primary-foreground hover:bg-primary-foreground/10"
            >
              {t("hero.secondary")}
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "2,500+", label: t("about.stat1"), icon: MapPin },
            { value: "50K+", label: t("about.stat2"), icon: Users },
            { value: "200+", label: t("about.stat3"), icon: Star },
            { value: "12", label: t("about.stat4"), icon: MapPin },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl px-4 py-3 text-center">
              <stat.icon className="mx-auto mb-1 h-4 w-4 text-secondary" />
              <p className="text-xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="text-xs text-primary-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentImage ? "w-8 bg-primary" : "w-2 bg-primary-foreground/40"
            }`}
            aria-label={`View slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
