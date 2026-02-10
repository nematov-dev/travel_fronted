"use client"

import Image from "next/image"
import { useLocale } from "@/lib/locale-context"
import { Globe, Shield, Heart, Compass } from "lucide-react"

const features = [
  {
    icon: Compass,
    title: "Expert Local Guides",
    desc: "Connect with certified guides who share the real stories behind each monument.",
  },
  {
    icon: Shield,
    title: "Safe & Trusted",
    desc: "Verified accommodations and transport partners for worry-free travel.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    desc: "Navigate in English, Uzbek, or Russian with full translation coverage.",
  },
  {
    icon: Heart,
    title: "Community Driven",
    desc: "Join thousands of travelers sharing tips, photos, and unforgettable moments.",
  },
]

export function AboutSection() {
  const { t } = useLocale()

  return (
    <section id="about" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/bukhara.jpg"
                alt="Bukhara architecture"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-card p-4 shadow-xl md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">90+</p>
                  <p className="text-sm text-muted-foreground">Visa-free countries</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h2 className="mb-4 text-3xl font-bold text-card-foreground lg:text-4xl text-balance">
              {t("about.title")}
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              {t("about.desc")}
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              {t("about.mission")}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3 rounded-xl border border-border bg-background p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-card-foreground">{feature.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
