import { NextResponse } from "next/server"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 100, email: 254, service: 100, message: 5000 } as const

type ContactPayload = {
  name?: unknown
  email?: unknown
  service?: unknown
  message?: unknown
  botcheck?: unknown
}

function readField(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

export async function POST(request: Request) {
  let payload: ContactPayload

  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 })
  }

  if (readField(payload.botcheck, 200)) {
    return NextResponse.json({ success: true })
  }

  const name = readField(payload.name, LIMITS.name)
  const email = readField(payload.email, LIMITS.email)
  const service = readField(payload.service, LIMITS.service)
  const message = readField(payload.message, LIMITS.message)

  if (!name || !email || !service || !message) {
    return NextResponse.json({ message: "Please complete every required field." }, { status: 400 })
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 })
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    return NextResponse.json(
      { message: "The contact form is not configured yet. Please email Avery directly." },
      { status: 503 },
    )
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "Avery Yeung Official Website",
        subject: `Website inquiry: ${service}`,
        name,
        email,
        service_requested: service,
        message,
      }),
    })
    const result = (await response.json()) as { success?: boolean }

    if (!response.ok || !result.success) {
      return NextResponse.json({ message: "Your message could not be sent. Please try again." }, { status: 502 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ message: "The contact service is temporarily unavailable." }, { status: 502 })
  }
}
