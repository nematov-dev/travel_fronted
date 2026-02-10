"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/locale-context"
import { places } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Star, ArrowRight } from "lucide-react"

export function DestinationsPreview() {
  const { locale, t } = useLocale()

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Popular Destinations
          </span>
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Explore Iconic Silk Road Cities
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {places.slice(0, 6).map((place) => (
            <Link
              key={place.id}
              href={`/explore/${place.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={place.image || "/placeholder.svg"}
                  alt={place.name[locale] || place.name.en}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-primary/80 px-2 py-0.5 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                      {place.category}
                    </span>
                    <h3 className="text-lg font-bold text-primary-foreground">
                      {place.name[locale] || place.name.en}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-foreground/30 px-2 py-1 backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
                    <span className="text-xs font-medium text-primary-foreground">
                      {place.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {place.description[locale] || place.description.en}
                </p>
                <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary">
                  {t("places.viewDetails")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/explore">
            <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              {t("nav.explore")} All Destinations
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
