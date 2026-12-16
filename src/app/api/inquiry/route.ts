import { NextResponse } from "next/server"
import { INQUIRY_TO, inquiryText, parseInquiry } from "@/lib/inquiry"

export async function POST(request: Request) {
    let payload: unknown
    try {
        payload = await request.json()
    } catch {
        return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
    }

    if (!payload || typeof payload !== "object") {
        return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
    }

    const inquiry = parseInquiry(payload)
    if (!inquiry.ok) {
        return NextResponse.json({ ok: false, error: inquiry.error }, { status: 400 })
    }

    if (inquiry.ignored) {
        return NextResponse.json({ ok: true })
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.INQUIRY_TO || INQUIRY_TO
    const from = process.env.INQUIRY_FROM

    if (!apiKey || !from) {
        return NextResponse.json(
            { ok: false, code: "unconfigured", email: to },
            { status: 503 }
        )
    }

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from,
            to: [to],
            reply_to: inquiry.email,
            subject: `Website inquiry from ${inquiry.name}`,
            text: inquiryText(inquiry),
        }),
    })

    if (!response.ok) {
        return NextResponse.json(
            { ok: false, error: "The inquiry could not be delivered. Please email Kim directly." },
            { status: 502 }
        )
    }

    return NextResponse.json({ ok: true })
}
