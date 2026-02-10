"use client"

import { useState } from "react"
import Image from "next/image"
import { useLocale } from "@/lib/locale-context"
import { sampleUser, sampleMoments } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  User,
  MapPin,
  Camera,
  Award,
  Settings,
  Edit3,
  Save,
  Heart,
  Lock,
  Route,
  Compass,
  Palette,
  Users,
} from "lucide-react"

const badgeIcons: Record<string, typeof Route> = {
  route: Route,
  compass: Compass,
  palette: Palette,
  camera: Camera,
  users: Users,
}

export default function ProfilePage() {
  const { t } = useLocale()
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(sampleUser.name)
  const [bio, setBio] = useState(sampleUser.bio)
  const [location, setLocation] = useState(sampleUser.location)
  const [showPwdForm, setShowPwdForm] = useState(false)

  const handleSave = () => {
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="border-b border-border bg-card px-4 py-8 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <User className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-card-foreground">
              {t("profile.title")}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        {/* Profile Card */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative h-32 bg-gradient-to-r from-primary to-primary/60">
            <div className="absolute -bottom-10 left-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-card bg-primary/10">
                <User className="h-10 w-10 text-primary" />
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 pt-14">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {isEditing ? (
                  <div className="flex flex-col gap-3 max-w-sm">
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-background border-border text-foreground"
                    />
                    <Input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="bg-background border-border text-foreground"
                    />
                    <Textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="bg-background border-border text-foreground"
                      rows={2}
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-card-foreground">{name}</h2>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {location}
                    </div>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{bio}</p>
                  </>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={isEditing ? handleSave : () => setIsEditing(true)}
                className="gap-1.5"
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4" /> Save
                  </>
                ) : (
                  <>
                    <Edit3 className="h-4 w-4" /> {t("profile.editProfile")}
                  </>
                )}
              </Button>
            </div>

            <div className="mt-5 flex gap-6">
              <div>
                <p className="text-lg font-bold text-card-foreground">{sampleUser.momentsCount}</p>
                <p className="text-xs text-muted-foreground">Moments</p>
              </div>
              <div>
                <p className="text-lg font-bold text-card-foreground">
                  {sampleUser.badges.filter((b) => b.earned).length}
                </p>
                <p className="text-xs text-muted-foreground">Badges</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="moments" className="w-full">
          <TabsList className="mb-6 w-full justify-start rounded-xl border border-border bg-card p-1">
            <TabsTrigger value="moments" className="gap-1.5 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Camera className="h-4 w-4" />
              {t("profile.moments")}
            </TabsTrigger>
            <TabsTrigger value="badges" className="gap-1.5 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Award className="h-4 w-4" />
              {t("profile.badges")}
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Moments Grid */}
          <TabsContent value="moments">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {sampleMoments.map((moment) => (
                <div key={moment.id} className="group relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={moment.image || "/placeholder.svg"}
                    alt={moment.caption}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/60 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="line-clamp-2 text-xs text-primary-foreground">{moment.caption}</p>
                    <div className="mt-1 flex items-center gap-2 text-primary-foreground/80">
                      <Heart className="h-3 w-3" />
                      <span className="text-xs">{moment.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Badges */}
          <TabsContent value="badges">
            <div className="grid gap-4 sm:grid-cols-2">
              {sampleUser.badges.map((badge) => {
                const IconComponent = badgeIcons[badge.icon] || Award
                return (
                  <div
                    key={badge.id}
                    className={cn(
                      "rounded-xl border p-4 transition-all",
                      badge.earned
                        ? "border-secondary/50 bg-secondary/5"
                        : "border-border bg-card"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                          badge.earned ? "bg-secondary/20" : "bg-muted"
                        )}
                      >
                        <IconComponent
                          className={cn(
                            "h-6 w-6",
                            badge.earned ? "text-secondary" : "text-muted-foreground"
                          )}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-card-foreground">{badge.name}</h3>
                          {badge.earned && (
                            <span className="rounded-full bg-secondary/20 px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                              Earned
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">{badge.description}</p>
                        <div className="mt-2">
                          <div className="mb-1 flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-medium text-card-foreground">
                              {badge.progress}/{badge.total}
                            </span>
                          </div>
                          <Progress
                            value={(badge.progress / badge.total) * 100}
                            className="h-1.5"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 text-lg font-bold text-card-foreground">{t("profile.changePwd")}</h3>
              {!showPwdForm ? (
                <Button
                  variant="outline"
                  onClick={() => setShowPwdForm(true)}
                  className="gap-2"
                >
                  <Lock className="h-4 w-4" />
                  {t("profile.changePwd")}
                </Button>
              ) : (
                <div className="flex max-w-sm flex-col gap-3">
                  <Input type="password" placeholder="Current Password" className="bg-background border-border text-foreground" />
                  <Input type="password" placeholder="New Password" className="bg-background border-border text-foreground" />
                  <Input type="password" placeholder="Confirm New Password" className="bg-background border-border text-foreground" />
                  <div className="flex gap-2">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Update Password
                    </Button>
                    <Button variant="outline" onClick={() => setShowPwdForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
