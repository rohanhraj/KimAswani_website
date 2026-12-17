export const INQUIRY_TO = "kimaswani@gmail.com"
export const INQUIRY_SENDER = "hello@zeturatech.com"

export type InquiryFields = {
    name: string
    email: string
    message: string
    company: string
}

export function readInquiry(input: unknown): InquiryFields | null {
    if (!input || typeof input !== "object") return null
    const data = input as Record<string, unknown>
    return {
        name: typeof data.name === "string" ? data.name.trim() : "",
        email: typeof data.email === "string" ? data.email.trim() : "",
        message: typeof data.message === "string" ? data.message.trim() : "",
        company: typeof data.company === "string" ? data.company.trim() : "",
    }
}

export function isDeliverableInquiry(fields: InquiryFields) {
    return (
        fields.name.length > 0 &&
        fields.name.length <= 200 &&
        fields.email.length <= 200 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) &&
        fields.message.length > 0 &&
        fields.message.length <= 5000
    )
}

export function inquiryPayload(fields: InquiryFields) {
    return {
        sender: { email: INQUIRY_SENDER, name: "Kim Aswani Website" },
        to: [{ email: INQUIRY_TO, name: "Kim Aswani" }],
        replyTo: { email: fields.email, name: fields.name },
        subject: `Website inquiry from ${fields.name}`,
        textContent: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
    }
}
