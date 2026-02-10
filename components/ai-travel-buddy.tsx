"use client"

import { useState, useRef, useEffect } from "react"
import { useLocale } from "@/lib/locale-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

const itineraries: Record<string, string> = {
  "3 days": `Here's a perfect 3-day itinerary for Uzbekistan:

**Day 1 - Tashkent:** Explore Chorsu Bazaar, visit the Amir Timur Museum, ride the ornate Tashkent Metro, and enjoy plov at a traditional restaurant.

**Day 2 - Samarkand:** Take the Afrosiyob train (2hrs). Visit Registan Square, Shah-i-Zinda necropolis, and Bibi-Khanym Mosque. Watch sunset from a rooftop cafe.

**Day 3 - Samarkand & Return:** Morning at Siab Bazaar, visit Gur-e-Amir mausoleum, afternoon train back to Tashkent.`,
  "5 days": `Here's a 5-day Silk Road adventure:

**Day 1-2 - Tashkent:** Old city, Chorsu Bazaar, museums, metro stations.

**Day 3 - Samarkand:** Registan, Shah-i-Zinda, Bibi-Khanym, Siab Bazaar.

**Day 4 - Bukhara:** Ark Fortress, Kalon Minaret, Lyab-i-Hauz, trading domes.

**Day 5 - Bukhara & Return:** Ismail Samani Mausoleum, Chor Minor, evening flight.`,
  "7 days": `The ultimate 7-day Uzbekistan journey:

**Day 1-2 - Tashkent:** Old city exploration, Chorsu Bazaar, museums, fine dining.

**Day 3-4 - Samarkand:** Registan, Shah-i-Zinda, Bibi-Khanym, Ulughbek Observatory, local silk workshops.

**Day 5-6 - Bukhara:** Ark Fortress, Kalon complex, Lyab-i-Hauz, trading domes, evening folklore show.

**Day 7 - Khiva (fly):** Full day in Ichan-Kala walled city, Kalta Minor, Islam Khodja Minaret.`,
}

function generateResponse(input: string): string {
  const lower = input.toLowerCase()

  if (lower.includes("3 day") || lower.includes("3-day") || lower.includes("three day")) {
    return itineraries["3 days"]
  }
  if (lower.includes("5 day") || lower.includes("5-day") || lower.includes("five day")) {
    return itineraries["5 days"]
  }
  if (lower.includes("7 day") || lower.includes("7-day") || lower.includes("week") || lower.includes("seven day")) {
    return itineraries["7 days"]
  }
  if (lower.includes("itinerary") || lower.includes("plan") || lower.includes("suggest")) {
    return `I'd love to help you plan your trip! How many days do you have? I can create itineraries for:

- **3 days** - Tashkent & Samarkand highlights
- **5 days** - The classic Silk Road route
- **7 days** - The ultimate Uzbekistan adventure

Just ask for any of these and I'll provide a detailed plan!`
  }
  if (lower.includes("food") || lower.includes("eat") || lower.includes("restaurant") || lower.includes("plov")) {
    return `Uzbek cuisine is absolutely delicious! Here are must-try dishes:

- **Plov** - The national dish, rice pilaf with lamb, carrots, and spices. Try it at Central Asian Plov Centre in Tashkent.
- **Shashlik** - Grilled meat skewers, best at street stalls.
- **Samsa** - Baked pastry filled with meat and onions.
- **Lagman** - Hand-pulled noodle soup.
- **Non** - Traditional bread baked in a tandoor.

For the best local experience, eat where the locals eat!`
  }
  if (lower.includes("weather") || lower.includes("climate") || lower.includes("when to visit") || lower.includes("best time")) {
    return `The best times to visit Uzbekistan are:

- **Spring (April-May):** Mild temperatures (20-28C), blooming landscapes, perfect for sightseeing.
- **Autumn (Sept-Oct):** Warm days (22-30C), harvest season, fewer crowds, beautiful light for photography.
- **Summer (June-Aug):** Very hot (35-45C), but fewer tourists and lower prices.
- **Winter (Dec-Feb):** Cold (0-10C), but magical snowy landscapes and almost no crowds.

I'd recommend **April-May** or **September-October** for the ideal experience!`
  }
  if (lower.includes("visa") || lower.includes("entry") || lower.includes("passport")) {
    return `Great news - Uzbekistan has become very tourist-friendly!

- **90+ countries** can visit visa-free for up to 30 days.
- **E-visa** available for many other nationalities.
- **Registration** is automatic at hotels; keep receipts.
- Your passport must be valid for 3+ months after your planned departure.

Check the official MFA website for the latest requirements for your nationality.`
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hello! Welcome to Uzbekistan Travel Buddy! I'm here to help you plan an amazing trip to one of Central Asia's most beautiful countries.

I can help with:
- Trip itineraries (3, 5, or 7 day plans)
- Food & restaurant recommendations
- Weather & best times to visit
- Visa information
- Transportation tips

What would you like to know?`
  }

  return `That's a great question about Uzbekistan! While I'm a simulated assistant, I can help with:

- **Trip planning** - Ask me for a 3, 5, or 7-day itinerary
- **Food recommendations** - Discover amazing Uzbek cuisine
- **Weather info** - Best times to visit
- **Visa requirements** - Entry information
- **Transportation** - Getting around the country

Just ask about any of these topics and I'll provide detailed information!`
}

export function AITravelBuddy() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { t } = useLocale()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsTyping(true)

    setTimeout(() => {
      const response = generateResponse(userMessage)
      setMessages((prev) => [...prev, { role: "assistant", content: response }])
      setIsTyping(false)
    }, 800 + Math.random() * 700)
  }

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 active:scale-95",
          isOpen
            ? "bg-foreground text-background"
            : "bg-primary text-primary-foreground"
        )}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[500px] w-[360px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center gap-3 bg-primary px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary-foreground">{t("ai.title")}</h3>
              <p className="text-xs text-primary-foreground/70">Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="mb-4 rounded-xl bg-muted p-3">
                <div className="mb-2 flex items-center gap-2">
                  <Bot className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary">AI Travel Buddy</span>
                </div>
                <p className="text-sm leading-relaxed text-card-foreground">{t("ai.greeting")}</p>
              </div>
            )}
            {messages.map((message, i) => (
              <div
                key={i}
                className={cn(
                  "mb-3 flex gap-2",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[80%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-card-foreground"
                  )}
                >
                  <p className="whitespace-pre-line">{message.content}</p>
                </div>
                {message.role === "user" && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <User className="h-4 w-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="rounded-xl bg-muted px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("ai.placeholder")}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button
                type="submit"
                size="sm"
                disabled={!input.trim()}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
