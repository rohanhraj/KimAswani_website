export const INQUIRY_TO = "kimaswani@gmail.com"

const LIMITS = { name: 120, email: 200, message: 4000 }

export type InquiryInput = {
    name?: unknown
    email?: unknown
    message?: unknown
    company?: unknown
}

export type Inquiry =
    | { ok: true; ignored: true }
    | { ok: true; ignored: false; name: string; email: string; message: string }
    | { ok: false; error: string }

function clean(value: unknown, max: number) {
    if (typeof value !== "string") return ""
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max)
}

export function parseInquiry(input: InquiryInput): Inquiry {
    if (typeof input.company === "string" && input.company.trim()) {
        return { ok: true, ignored: true }
    }

    const name = clean(input.name, LIMITS.name)
    const email = clean(input.email, LIMITS.email)
    const message = clean(input.message, LIMITS.message)

    if (!name || !email || !message) {
        return { ok: false, error: "Name, email, and project details are required." }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, error: "Enter a valid email address." }
    }

    return { ok: true, ignored: false, name, email, message }
}

export function inquiryText(inquiry: { name: string; email: string; message: string }) {
    return [
        "New inquiry from kimaswani.com",
        "",
        inquiry.message,
        "",
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
    ].join("\n")
}
