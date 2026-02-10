"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/locale-context"
import { sampleMoments } from "@/lib/data"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  MapPin,
  Camera,
  Calendar,
  User,
  Heart,
} from "lucide-react"

const mockUsers: Record<string, { name: string; bio: string; location: string; joined: string; posts: number; followers: number; following: number }> = {
  u1: { name: "Sarah Johnson", bio: "Travel photographer and Silk Road enthusiast. Documenting beauty one city at a time.", location: "London, UK", joined: "March 2024", posts: 24, followers: 1842, following: 256 },
  u2: { name: "Marco Rossi", bio: "Italian explorer in Central Asia. Always looking for the perfect shot and the best local food.", location: "Rome, Italy", joined: "June 2024", posts: 18, followers: 923, following: 178 },
  u3: { name: "Yuki Tanaka", bio: "Architect fascinated by Islamic geometry and Silk Road architecture. Currently exploring Uzbekistan.", location: "Tokyo, Japan", joined: "August 2024", posts: 15, followers: 1205, following: 312 },
  u4: { name: "Elena Petrova", bio: "Russian-born travel writer. Central Asia is my second home.", location: "Moscow, Russia", joined: "January 2024", posts: 31, followers: 2456, following: 189 },
  u5: { name: "James Wilson", bio: "Adventure traveler and history buff. Trekking the ancient Silk Road.", location: "New York, USA", joined: "May 2024", posts: 12, followers: 567, following: 134 },
}

export default function UserDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = use(params)
  const { t } = useLocale()
  const user = mockUsers[userId] || mockUsers.u1
  const userMoments = sampleMoments.filter((m) => m.userId === userId)

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Back */}
      <div className="border-b border-border bg-card px-4 py-4 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/feed"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Feed
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
        {/* Profile Header */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-6 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <User className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-xl font-bold text-card-foreground">{user.name}</h1>
          <div className="mt-1 flex items-center justify-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {user.location}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{user.bio}</p>

          <div className="mt-5 flex items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-lg font-bold text-card-foreground">{user.posts}</p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-card-foreground">{user.followers.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-card-foreground">{user.following}</p>
              <p className="text-xs text-muted-foreground">Following</p>
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Follow
            </Button>
            <Button variant="outline">Message</Button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            Joined {user.joined}
          </div>
        </div>

        {/* User Moments Grid */}
        <div className="mb-4 flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">{t("profile.moments")}</h2>
        </div>

        {userMoments.length > 0 ? (
          <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-2xl">
            {userMoments.map((moment) => (
              <div key={moment.id} className="group relative aspect-square">
                <Image
                  src={moment.image || "/placeholder.svg"}
                  alt={moment.caption}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-all group-hover:bg-foreground/40 group-hover:opacity-100">
                  <div className="flex items-center gap-1 text-primary-foreground">
                    <Heart className="h-5 w-5" />
                    <span className="font-semibold">{moment.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
            <Camera className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No moments shared yet</p>
          </div>
        )}
      </div>
    </div>
  )
}
