"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Mail } from "lucide-react"
import Link from "next/link"

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<"register" | "verify">("register")
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [serverOtp, setServerOtp] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfo(null)

    if (!email) {
      setError("Email is required.")
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/auth/users/email/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        const message = data.detail || "Registration failed"
        throw new Error(message)
      }

      setServerOtp(data.otp ?? null)
      setInfo("Registration successful. Please enter the OTP sent to your email.")
      setStep("verify")
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message)
      else setError("Unexpected error")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const res = await fetch(`${API_BASE_URL}/auth/verify-otp/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        const message = data.detail || "OTP verification failed"
        throw new Error(message)
      }

      if (typeof window !== "undefined" && data.token) {
        localStorage.setItem("authToken", data.token)
      }

      router.push("/profile")
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message)
      else setError("Unexpected error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-20">
      <div className="w-full max-w-md">
        <Card className="shadow-xl">
          {step === "register" ? (
            <form onSubmit={handleRegisterSubmit}>
              <CardHeader className="pb-4">
                <h2 className="text-center text-lg font-semibold">Register</h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {error && <p className="text-sm text-red-500">{error}</p>}
                {info && <p className="text-sm text-emerald-600">{info}</p>}

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-white"
                  disabled={isLoading}
                >
                  {isLoading ? "Loading..." : "Register"}
                </Button>
              </CardContent>
              <CardFooter className="flex justify-center border-t border-border pt-4">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-medium text-primary hover:underline"
                  >
                    Login
                  </Link>
                </p>
              </CardFooter>
            </form>
          ) : (
            <form onSubmit={handleVerifySubmit}>
              <CardHeader className="pb-4">
                <h2 className="text-center text-lg font-semibold">
                  Verify your email
                </h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {error && <p className="text-sm text-red-500">{error}</p>}
                {serverOtp && (
                  <p className="text-xs text-muted-foreground">
                    Dev mode OTP: <span className="font-mono">{serverOtp}</span>
                  </p>
                )}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="otp">OTP</Label>
                  <Input
                    id="otp"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary text-white"
                  disabled={isLoading}
                >
                  {isLoading ? "Verifying..." : "Verify & Continue"}
                </Button>
              </CardContent>
            </form>
          )}
        </Card>
      </div>
    </main>
  )
}
