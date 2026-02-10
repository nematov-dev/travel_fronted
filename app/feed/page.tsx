"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/locale-context"
import { sampleMoments, type TravelMoment, type Comment } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  Search,
  MapPin,
  User,
  ImagePlus,
  Camera,
} from "lucide-react"

export default function FeedPage() {
  const { t } = useLocale()
  const [moments, setMoments] = useState<TravelMoment[]>(sampleMoments)
  const [searchQuery, setSearchQuery] = useState("")
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({})
  const [showNewPost, setShowNewPost] = useState(false)
  const [newCaption, setNewCaption] = useState("")

  const filteredMoments = searchQuery
    ? moments.filter(
        (m) =>
          m.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.caption.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : moments

  const handleLike = (momentId: string) => {
    setMoments((prev) =>
      prev.map((m) =>
        m.id === momentId
          ? { ...m, liked: !m.liked, likes: m.liked ? m.likes - 1 : m.likes + 1 }
          : m
      )
    )
  }

  const handleComment = (momentId: string) => {
    const text = commentInputs[momentId]?.trim()
    if (!text) return
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      userId: "u-me",
      userName: "You",
      userAvatar: "",
      text,
      date: new Date().toISOString().split("T")[0],
    }
    setMoments((prev) =>
      prev.map((m) =>
        m.id === momentId ? { ...m, comments: [...m.comments, newComment] } : m
      )
    )
    setCommentInputs((prev) => ({ ...prev, [momentId]: "" }))
  }

  const handleNewPost = () => {
    if (!newCaption.trim()) return
    const newMoment: TravelMoment = {
      id: `m-${Date.now()}`,
      userId: "u-me",
      userName: "You",
      userAvatar: "",
      image: "/images/hero-samarkand.jpg",
      caption: newCaption,
      location: "Uzbekistan",
      likes: 0,
      comments: [],
      liked: false,
      date: new Date().toISOString().split("T")[0],
    }
    setMoments([newMoment, ...moments])
    setNewCaption("")
    setShowNewPost(false)
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="border-b border-border bg-card px-4 py-8 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3">
            <Camera className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-card-foreground">
              {t("feed.title")}
            </h1>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("feed.searchPlaceholder")}
              className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-6 lg:px-8">
        {/* New Post */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-card">
          <button
            onClick={() => setShowNewPost(!showNewPost)}
            className="flex w-full items-center gap-3 p-4 text-left hover:bg-muted/50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <span className="flex-1 text-sm text-muted-foreground">{t("feed.post")}</span>
            <ImagePlus className="h-5 w-5 text-primary" />
          </button>
          {showNewPost && (
            <div className="border-t border-border p-4">
              <textarea
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                placeholder="What did you discover today?"
                className="mb-3 w-full resize-none rounded-xl border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                rows={3}
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleNewPost}
                  disabled={!newCaption.trim()}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                  Post
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Feed */}
        <div className="flex flex-col gap-6">
          {filteredMoments.map((moment) => (
            <article
              key={moment.id}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              {/* Post Header */}
              <div className="flex items-center gap-3 p-4">
                <Link href={`/feed/user/${moment.userId}`}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                </Link>
                <div className="flex-1">
                  <Link
                    href={`/feed/user/${moment.userId}`}
                    className="text-sm font-semibold text-card-foreground hover:text-primary transition-colors"
                  >
                    {moment.userName}
                  </Link>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {moment.location}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{moment.date}</span>
              </div>

              {/* Post Image */}
              <div className="relative aspect-square">
                <Image
                  src={moment.image || "/placeholder.svg"}
                  alt={moment.caption}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Actions */}
              <div className="p-4">
                <div className="mb-3 flex items-center gap-4">
                  <button
                    onClick={() => handleLike(moment.id)}
                    className="flex items-center gap-1.5 transition-colors"
                    aria-label={moment.liked ? "Unlike" : "Like"}
                  >
                    <Heart
                      className={cn(
                        "h-5 w-5 transition-colors",
                        moment.liked
                          ? "fill-destructive text-destructive"
                          : "text-muted-foreground hover:text-destructive"
                      )}
                    />
                    <span className="text-sm font-medium text-card-foreground">{moment.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm font-medium text-card-foreground">{moment.comments.length}</span>
                  </button>
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-card-foreground">
                  <span className="font-semibold">{moment.userName}</span>{" "}
                  {moment.caption}
                </p>

                {/* Comments */}
                {moment.comments.length > 0 && (
                  <div className="mt-3 flex flex-col gap-2">
                    {moment.comments.map((comment) => (
                      <p key={comment.id} className="text-sm text-muted-foreground">
                        <span className="font-semibold text-card-foreground">
                          {comment.userName}
                        </span>{" "}
                        {comment.text}
                      </p>
                    ))}
                  </div>
                )}

                {/* Add Comment */}
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={commentInputs[moment.id] || ""}
                    onChange={(e) =>
                      setCommentInputs((prev) => ({
                        ...prev,
                        [moment.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleComment(moment.id)
                    }}
                    placeholder={`${t("feed.comment")}...`}
                    className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <Button
                    size="sm"
                    onClick={() => handleComment(moment.id)}
                    disabled={!commentInputs[moment.id]?.trim()}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
