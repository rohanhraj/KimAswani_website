import { inquiryPayload, isDeliverableInquiry, readInquiry } from "@/lib/inquiry-mail"

export async function POST(request: Request) {
    const fields = readInquiry(await request.json().catch(() => null))
    if (!fields) return Response.json({ ok: false }, { status: 400 })
    if (fields.company) return Response.json({ ok: true })
    if (!isDeliverableInquiry(fields)) return Response.json({ ok: false }, { status: 400 })

    const apiKey = process.env.BREVO_API_KEY
    if (!apiKey) return Response.json({ ok: false, code: "unconfigured" }, { status: 503 })

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            accept: "application/json",
            "api-key": apiKey,
            "content-type": "application/json",
        },
        body: JSON.stringify(inquiryPayload(fields)),
    })

    if (!response.ok) return Response.json({ ok: false }, { status: 502 })
    return Response.json({ ok: true })
}
