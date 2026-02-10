"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/locale-context"
import { places } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Star, MapPin, X, ArrowRight, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ExplorePage() {
  const { locale, t } = useLocale()
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null)
  const [hoveredPlace, setHoveredPlace] = useState<string | null>(null)

  const selected = places.find((p) => p.id === selectedPlace)

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="border-b border-border bg-card px-4 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Interactive Map
          </span>
          <h1 className="text-3xl font-bold text-card-foreground lg:text-4xl">
            {t("nav.explore")} Uzbekistan
          </h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Click on any pin to discover the wonders of each destination.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-primary/5">
              {/* SVG Uzbekistan Map Outline */}
              <svg
                viewBox="0 0 100 80"
                className="absolute inset-0 h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simplified Uzbekistan outline */}
                <path
                  d="M10 25 L25 15 L40 12 L55 10 L70 15 L85 12 L90 20 L92 30 L88 40 L82 45 L75 42 L70 48 L65 55 L55 60 L48 65 L40 62 L35 55 L28 52 L20 48 L15 40 L12 32 Z"
                  fill="hsl(var(--primary) / 0.08)"
                  stroke="hsl(var(--primary) / 0.3)"
                  strokeWidth="0.5"
                />

                {/* Region lines */}
                <path
                  d="M40 12 L38 35 M55 10 L55 45 M70 15 L68 48"
                  stroke="hsl(var(--primary) / 0.1)"
                  strokeWidth="0.3"
                  strokeDasharray="1,1"
                />
              </svg>

              {/* Location Pins */}
              {places.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place.id)}
                  onMouseEnter={() => setHoveredPlace(place.id)}
                  onMouseLeave={() => setHoveredPlace(null)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${place.coordinates.x}%`,
                    top: `${place.coordinates.y}%`,
                  }}
                  aria-label={`View ${place.name.en}`}
                >
                  {/* Pulse ring */}
                  <span
                    className={cn(
                      "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all",
                      selectedPlace === place.id
                        ? "h-10 w-10 animate-ping bg-primary/20"
                        : "h-6 w-6 bg-transparent"
                    )}
                  />
                  {/* Pin */}
                  <div
                    className={cn(
                      "relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-all hover:scale-110 md:h-10 md:w-10",
                      selectedPlace === place.id
                        ? "scale-125 border-secondary bg-primary"
                        : "border-primary-foreground bg-primary"
                    )}
                  >
                    <MapPin className="h-4 w-4 text-primary-foreground md:h-5 md:w-5" />
                  </div>
                  {/* Label */}
                  <span
                    className={cn(
                      "absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-semibold transition-opacity",
                      hoveredPlace === place.id || selectedPlace === place.id
                        ? "bg-card text-card-foreground shadow-md opacity-100"
                        : "opacity-0"
                    )}
                  >
                    {place.name[locale] || place.name.en}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar - Quick View */}
          <div className="flex flex-col gap-4">
            {selected ? (
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="relative aspect-video">
                  <Image
                    src={selected.image || "/placeholder.svg"}
                    alt={selected.name[locale] || selected.name.en}
                    fill
                    className="object-cover"
                  />
                  <button
                    onClick={() => setSelectedPlace(null)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/50 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-foreground/70"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-3 left-3">
                    <span className="rounded-full bg-primary/80 px-2 py-0.5 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                      {selected.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-card-foreground">
                    {selected.name[locale] || selected.name.en}
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="text-sm font-semibold text-card-foreground">{selected.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({selected.reviewCount.toLocaleString()} {t("places.reviews").toLowerCase()})
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {selected.description[locale] || selected.description.en}
                  </p>
                  <Link href={`/explore/${selected.id}`}>
                    <Button className="mt-4 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                      {t("places.viewDetails")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-card-foreground">Select a location</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Click any pin on the map to see details
                </p>
              </div>
            )}

            {/* All Places List */}
            <div className="flex flex-col gap-2">
              {places.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-3 text-left transition-all",
                    selectedPlace === place.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/30"
                  )}
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={place.image || "/placeholder.svg"}
                      alt={place.name[locale] || place.name.en}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-semibold text-card-foreground">
                      {place.name[locale] || place.name.en}
                    </h4>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-secondary text-secondary" />
                      <span className="text-xs text-muted-foreground">{place.rating}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
