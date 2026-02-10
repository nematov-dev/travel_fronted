"use client"

import { useState, useRef, useEffect } from "react"
import { useLocale } from "@/lib/locale-context"
import { sampleChatMessages, type ChatMessage } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Users, MapPin, Sparkles, UserCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const onlineUsers = [
  { id: "u1", name: "Sarah Johnson", status: "online" },
  { id: "u2", name: "Marco Rossi", status: "online" },
  { id: "u3", name: "Yuki Tanaka", status: "away" },
  { id: "u4", name: "Elena Petrova", status: "online" },
  { id: "u5", name: "James Wilson", status: "offline" },
]

function formatTime(timestamp: string) {
  const date = new Date(timestamp)
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

function UserAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
  const colors = [
    "bg-primary text-primary-foreground",
    "bg-secondary text-secondary-foreground",
    "bg-chart-1 text-card-foreground",
    "bg-chart-2 text-card-foreground",
  ]
  const colorIdx = name.length % colors.length
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full text-xs font-bold",
        colors[colorIdx],
        className
      )}
    >
      {initials}
    </div>
  )
}

export default function CommunityPage() {
  const { t } = useLocale()
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChatMessages)
  const [newMessage, setNewMessage] = useState("")
  const [showSidebar, setShowSidebar] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!newMessage.trim()) return
    const msg: ChatMessage = {
      id: `ch${Date.now()}`,
      userId: "u1",
      userName: "Sarah Johnson",
      userAvatar: "",
      text: newMessage,
      timestamp: new Date().toISOString(),
    }
    setMessages([...messages, msg])
    setNewMessage("")
  }

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-7xl">
        {/* Sidebar - Online Users */}
        <aside
          className={cn(
            "flex w-72 flex-col border-r border-border bg-card transition-all",
            "hidden lg:flex",
            showSidebar && "fixed inset-0 top-16 z-40 flex w-full lg:relative lg:w-72"
          )}
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">Online Travelers</h2>
            </div>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {onlineUsers.filter((u) => u.status === "online").length} online
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            <div className="flex flex-col gap-1">
              {onlineUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                >
                  <div className="relative">
                    <UserAvatar name={user.name} className="h-9 w-9" />
                    <div
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card",
                        user.status === "online"
                          ? "bg-emerald-500"
                          : user.status === "away"
                            ? "bg-amber-400"
                            : "bg-muted-foreground/40"
                      )}
                    />
                  </div>
                  <div className="flex-1 truncate">
                    <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{user.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3">
              <Sparkles className="h-4 w-4 text-secondary" />
              <p className="text-xs text-muted-foreground">
                Chat with fellow travelers and share tips about Uzbekistan!
              </p>
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex flex-1 flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:px-6">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setShowSidebar(!showSidebar)}
              >
                <Users className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h1 className="font-semibold text-foreground">{t("chat.title")}</h1>
                  <p className="text-xs text-muted-foreground">
                    {onlineUsers.filter((u) => u.status === "online").length} travelers online
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {/* Welcome Banner */}
              <div className="mx-auto mb-4 rounded-2xl bg-primary/5 px-6 py-4 text-center">
                <MapPin className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="text-sm font-medium text-foreground">
                  Welcome to the Travelers Community
                </p>
                <p className="text-xs text-muted-foreground">
                  Share tips, ask questions, and connect with fellow Uzbekistan travelers
                </p>
              </div>

              {messages.map((msg) => {
                const isOwn = msg.userId === "u1"
                return (
                  <div
                    key={msg.id}
                    className={cn("flex gap-3", isOwn && "flex-row-reverse")}
                  >
                    <UserAvatar name={msg.userName} className="h-8 w-8 flex-shrink-0" />
                    <div
                      className={cn(
                        "max-w-[75%] rounded-2xl px-4 py-2.5",
                        isOwn
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      )}
                    >
                      {!isOwn && (
                        <p className="mb-0.5 text-xs font-semibold opacity-70">
                          {msg.userName}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <p
                        className={cn(
                          "mt-1 text-right text-[10px]",
                          isOwn ? "opacity-70" : "text-muted-foreground"
                        )}
                      >
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t border-border bg-card p-4 lg:px-6">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="mx-auto flex max-w-3xl items-center gap-3"
            >
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={t("chat.placeholder")}
                className="flex-1 rounded-full border-border bg-muted text-foreground placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                size="icon"
                className="h-10 w-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!newMessage.trim()}
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">{t("chat.send")}</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
