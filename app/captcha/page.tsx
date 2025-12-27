"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { sendVisitorInfo, getVisitorLocation } from "../actions"

export default function CaptchaPage() {
  const router = useRouter()
  const [captchaCode, setCaptchaCode] = useState("")
  const [userInput, setUserInput] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString()
    setCaptchaCode(code)
  }

  const handleSubmit = async () => {
    if (userInput === captchaCode) {
      try {
        const locationData = await getVisitorLocation()
        await sendVisitorInfo({
          ip: locationData.ip || "Unknown",
          city: locationData.city || "Unknown",
          country: locationData.country || "Unknown",
        })
      } catch (error) {
        console.error("[v0] Failed to get visitor info:", error)
      }

      sessionStorage.setItem("captchaVerified", "true")
      router.push("/")
    } else {
      setError("Invalid captcha code. Please try again.")
      setUserInput("")
      generateCaptcha()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">Security Verification</h1>

          <p className="text-sm text-gray-600 text-center mb-6">Please enter the code below to continue</p>

          <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-6 mb-6 text-center">
            <div
              className="text-4xl font-bold tracking-wider text-gray-800 select-none"
              style={{ fontFamily: "monospace" }}
            >
              {captchaCode}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="captcha">Enter the code above</Label>
              <Input
                id="captcha"
                value={userInput}
                onChange={(e) => {
                  setUserInput(e.target.value.replace(/\D/g, "").slice(0, 4))
                  setError("")
                }}
                placeholder="4-digit code"
                maxLength={4}
                inputMode="numeric"
                className="text-center text-2xl tracking-wider"
              />
            </div>

            {error && <p className="text-sm text-red-600 text-center">{error}</p>}

            <Button
              onClick={handleSubmit}
              disabled={userInput.length !== 4}
              className="w-full bg-[#D40511] hover:bg-[#A00410] text-white py-6 text-lg font-semibold"
            >
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
