"use client"

import React from "react"

import { useState } from "react"
import { useLocale } from "@/lib/locale-context"
import { places, sampleMoments, sampleReviews, type Place } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  MapPin,
  Users,
  Camera,
  Star,
  Plus,
  Pencil,
  Trash2,
  BarChart3,
  Eye,
  MessageSquare,
  TrendingUp,
  Shield,
} from "lucide-react"
import Image from "next/image"

const tabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "places", label: "Places", icon: MapPin },
  { id: "users", label: "Users", icon: Users },
  { id: "content", label: "Content", icon: Camera },
] as const

type Tab = (typeof tabs)[number]["id"]

const mockUsers = [
  { id: "u1", name: "Sarah Johnson", email: "sarah@example.com", moments: 24, joinDate: "2024-03-15", status: "active" },
  { id: "u2", name: "Marco Rossi", email: "marco@example.com", moments: 18, joinDate: "2024-05-22", status: "active" },
  { id: "u3", name: "Yuki Tanaka", email: "yuki@example.com", moments: 31, joinDate: "2024-01-10", status: "active" },
  { id: "u4", name: "Elena Petrova", email: "elena@example.com", moments: 12, joinDate: "2024-07-08", status: "suspended" },
  { id: "u5", name: "James Wilson", email: "james@example.com", moments: 7, joinDate: "2024-09-20", status: "active" },
]

function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: {
  title: string
  value: string
  change: string
  icon: React.ElementType
}) {
  return (
    <Card className="border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-1 text-3xl font-bold text-foreground">{value}</p>
            <div className="mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span className="text-xs text-emerald-600">{change}</span>
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PlaceFormDialog({
  place,
  trigger,
}: {
  place?: Place
  trigger: React.ReactNode
}) {
  const isEdit = !!place
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {isEdit ? "Edit Place" : "Add New Place"}
          </DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label className="text-foreground">Name (English)</Label>
            <Input defaultValue={place?.name.en || ""} placeholder="Place name" />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-foreground">Name (Uzbek)</Label>
            <Input defaultValue={place?.name.uz || ""} placeholder="Joy nomi" />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-foreground">Name (Russian)</Label>
            <Input defaultValue={place?.name.ru || ""} placeholder="Название места" />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-foreground">Category</Label>
            <Input defaultValue={place?.category || ""} placeholder="e.g. Historic City" />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-foreground">Description (English)</Label>
            <textarea
              defaultValue={place?.description.en || ""}
              placeholder="Short description..."
              className="min-h-20 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Map X (%)</Label>
              <Input
                type="number"
                defaultValue={place?.coordinates.x || 50}
                placeholder="0-100"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-foreground">Map Y (%)</Label>
              <Input
                type="number"
                defaultValue={place?.coordinates.y || 50}
                placeholder="0-100"
              />
            </div>
          </div>
          <Button
            type="button"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isEdit ? "Update Place" : "Add Place"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default function AdminPage() {
  const { t } = useLocale()
  const [activeTab, setActiveTab] = useState<Tab>("overview")

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{t("admin.title")}</h1>
            <p className="text-sm text-muted-foreground">
              Manage places, users, and content
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-1 overflow-x-auto rounded-xl bg-muted p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Places"
                value={String(places.length)}
                change="+2 this month"
                icon={MapPin}
              />
              <StatCard
                title="Total Users"
                value={String(mockUsers.length)}
                change="+12% growth"
                icon={Users}
              />
              <StatCard
                title="Travel Moments"
                value={String(sampleMoments.length)}
                change="+8 this week"
                icon={Camera}
              />
              <StatCard
                title="Reviews"
                value={String(sampleReviews.length)}
                change="+3 today"
                icon={Star}
              />
            </div>

            {/* Recent Activity */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  {[
                    { icon: Camera, text: "Sarah Johnson posted a new travel moment", time: "2 hours ago", color: "text-primary" },
                    { icon: Star, text: "Marco Rossi reviewed Samarkand (5 stars)", time: "4 hours ago", color: "text-secondary" },
                    { icon: Users, text: "New user James Wilson registered", time: "1 day ago", color: "text-chart-2" },
                    { icon: MessageSquare, text: "15 new messages in Community Chat", time: "1 day ago", color: "text-chart-1" },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-center gap-4 rounded-lg p-3 hover:bg-muted transition-colors">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                        <activity.icon className={`h-5 w-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Places Tab */}
        {activeTab === "places" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                {t("admin.managePlaces")}
              </h2>
              <PlaceFormDialog
                trigger={
                  <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="h-4 w-4" />
                    {t("admin.addPlace")}
                  </Button>
                }
              />
            </div>
            <Card className="border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-muted-foreground">Place</TableHead>
                      <TableHead className="text-muted-foreground">Category</TableHead>
                      <TableHead className="text-muted-foreground">Rating</TableHead>
                      <TableHead className="text-muted-foreground">Reviews</TableHead>
                      <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {places.map((place) => (
                      <TableRow key={place.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="relative h-12 w-16 overflow-hidden rounded-lg">
                              <Image
                                src={place.image || "/placeholder.svg"}
                                alt={place.name.en}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{place.name.en}</p>
                              <p className="text-xs text-muted-foreground">{place.name.uz}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                            {place.category}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
                            <span className="text-sm font-medium text-foreground">{place.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-foreground">{place.reviewCount.toLocaleString()}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <PlaceFormDialog
                              place={place}
                              trigger={
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              }
                            />
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                {t("admin.manageUsers")}
              </h2>
              <Input placeholder="Search users..." className="max-w-xs" />
            </div>
            <Card className="border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-muted-foreground">User</TableHead>
                      <TableHead className="text-muted-foreground">Moments</TableHead>
                      <TableHead className="text-muted-foreground">Joined</TableHead>
                      <TableHead className="text-muted-foreground">Status</TableHead>
                      <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                              {user.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-foreground">{user.moments}</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {new Date(user.joinDate).toLocaleDateString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              user.status === "active"
                                ? "bg-emerald-500/10 text-emerald-600"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {user.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === "content" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">Content Moderation</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sampleMoments.map((moment) => (
                <Card key={moment.id} className="border-border overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={moment.image || "/placeholder.svg"}
                      alt={moment.caption}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs font-medium text-card">{moment.userName}</p>
                      <p className="text-[11px] text-card/70">{moment.location}</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="mb-3 line-clamp-2 text-sm text-foreground">{moment.caption}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3" /> {moment.likes} likes
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-3 w-3" /> {moment.comments.length}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-emerald-600 hover:bg-emerald-500/10">
                          Approve
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-destructive hover:bg-destructive/10">
                          Remove
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
