"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/locale-context"
import { places, sampleReviews } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
  Star,
  ArrowLeft,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  User,
} from "lucide-react"

export default function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { locale, t } = useLocale()
  const [currentGalleryImage, setCurrentGalleryImage] = useState(0)
  const [newReviewRating, setNewReviewRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [reviews, setReviews] = useState(
    sampleReviews.filter((r) => r.placeId === id)
  )

  const place = places.find((p) => p.id === id)

  if (!place) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background pt-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Place not found</h1>
          <Link href="/explore">
            <Button className="mt-4 bg-primary text-primary-foreground">
              {t("places.backToMap")}
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmitReview = () => {
    if (!reviewText.trim() || newReviewRating === 0) return
    const newReview = {
      id: `r-${Date.now()}`,
      userId: "u-me",
      userName: "You",
      userAvatar: "",
      placeId: id,
      rating: newReviewRating,
      text: reviewText,
      date: new Date().toISOString().split("T")[0],
    }
    setReviews([newReview, ...reviews])
    setReviewText("")
    setNewReviewRating(0)
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Back Button */}
      <div className="border-b border-border bg-card px-4 py-4 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("places.backToMap")}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Gallery */}
        <div className="relative mb-8 aspect-[21/9] overflow-hidden rounded-2xl">
          <Image
            src={place.gallery[currentGalleryImage] || place.image}
            alt={place.name[locale] || place.name.en}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />

          {/* Gallery Navigation */}
          {place.gallery.length > 1 && (
            <>
              <button
                onClick={() =>
                  setCurrentGalleryImage(
                    (currentGalleryImage - 1 + place.gallery.length) %
                      place.gallery.length
                  )
                }
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/30 text-primary-foreground backdrop-blur-sm transition hover:bg-foreground/50"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() =>
                  setCurrentGalleryImage(
                    (currentGalleryImage + 1) % place.gallery.length
                  )
                }
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/30 text-primary-foreground backdrop-blur-sm transition hover:bg-foreground/50"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Info Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <span className="mb-2 inline-block rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
              {place.category}
            </span>
            <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl">
              {place.name[locale] || place.name.en}
            </h1>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-secondary text-secondary" />
                <span className="font-semibold text-primary-foreground">{place.rating}</span>
                <span className="text-primary-foreground/70">
                  ({place.reviewCount.toLocaleString()} {t("places.reviews").toLowerCase()})
                </span>
              </div>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          <div className="absolute bottom-6 right-6 flex gap-2">
            {place.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrentGalleryImage(i)}
                className={cn(
                  "h-12 w-16 overflow-hidden rounded-lg border-2 transition-all",
                  i === currentGalleryImage
                    ? "border-primary-foreground"
                    : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`Gallery ${i + 1}`}
                  width={64}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <div className="mb-8 rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-card-foreground">About this place</h2>
              <p className="leading-relaxed text-muted-foreground">
                {place.longDescription[locale] || place.longDescription.en}
              </p>
            </div>

            {/* Highlights */}
            <div className="mb-8 rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-card-foreground">Highlights</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {place.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-3 rounded-xl bg-background p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-card-foreground">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-card-foreground">
                  {t("places.reviews")} ({reviews.length})
                </h2>
              </div>

              {/* Write Review */}
              <div className="mb-6 rounded-xl border border-border bg-background p-4">
                <h3 className="mb-3 text-sm font-semibold text-card-foreground">
                  {t("places.writeReview")}
                </h3>
                <div className="mb-3 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setNewReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={cn(
                          "h-6 w-6 transition-colors",
                          (hoverRating || newReviewRating) >= star
                            ? "fill-secondary text-secondary"
                            : "text-border"
                        )}
                      />
                    </button>
                  ))}
                </div>
                <Textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience..."
                  className="mb-3 bg-card border-border text-foreground"
                  rows={3}
                />
                <Button
                  onClick={handleSubmitReview}
                  disabled={!reviewText.trim() || newReviewRating === 0}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                  Submit Review
                </Button>
              </div>

              {/* Review List */}
              <div className="flex flex-col gap-4">
                {reviews.map((review) => (
                  <div key={review.id} className="rounded-xl border border-border bg-background p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-card-foreground">
                            {review.userName}
                          </span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={cn(
                                  "h-3 w-3",
                                  review.rating >= star
                                    ? "fill-secondary text-secondary"
                                    : "text-border"
                                )}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {review.date}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24 flex flex-col gap-4">
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="mb-3 text-lg font-bold text-card-foreground">Quick Info</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {place.name[locale] || place.name.en}, Uzbekistan
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 fill-secondary text-secondary" />
                    <span className="text-sm text-muted-foreground">
                      {place.rating} / 5.0 ({place.reviewCount.toLocaleString()} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Best visited Apr-Oct</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="mb-3 text-lg font-bold text-card-foreground">Other Destinations</h3>
                <div className="flex flex-col gap-2">
                  {places
                    .filter((p) => p.id !== id)
                    .slice(0, 4)
                    .map((p) => (
                      <Link
                        key={p.id}
                        href={`/explore/${p.id}`}
                        className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-background"
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={p.image || "/placeholder.svg"}
                            alt={p.name[locale] || p.name.en}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-card-foreground">
                            {p.name[locale] || p.name.en}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Star className="h-3 w-3 fill-secondary text-secondary" />
                            {p.rating}
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
