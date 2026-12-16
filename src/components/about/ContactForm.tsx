"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Instagram, Youtube, Facebook, Mail } from "lucide-react"

const INQUIRY_TO = "kimaswani@gmail.com"

const predefinedSubject = encodeURIComponent("Inquiry: Aerial Cinematography Services")
const predefinedBody = encodeURIComponent(`Hi Kim,

I am reaching out to inquire about your aerial cinematography services for an upcoming project.

Project, dates, location:

Looking forward to hearing from you.`)

export function ContactForm() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
    const [notice, setNotice] = useState("")

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setNotice("")

        const form = e.currentTarget
        const formData = new FormData(form)
        if (String(formData.get("company") || "").trim()) {
            form.reset()
            setStatus("sent")
            setNotice(`Sent to ${INQUIRY_TO}.`)
            return
        }

        const name = String(formData.get("name") || "").trim()
        const email = String(formData.get("email") || "").trim()
        const message = String(formData.get("message") || "").trim()
        setStatus("sending")

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_TO)}`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    name,
                    email,
                    message,
                    _subject: `Website inquiry from ${name}`,
                    _replyto: email,
                    _template: "table",
                    _captcha: "false",
                }),
                signal: AbortSignal.timeout(90000),
            })
            const result = await response.json().catch(() => null)
            const sent = result?.success === true || result?.success === "true"

            if (sent) {
                form.reset()
                setStatus("sent")
                setNotice(`Sent to ${INQUIRY_TO}.`)
                return
            }

            setStatus("idle")
            const detail = typeof result?.message === "string" ? result.message : ""
            setNotice(
                detail.toLowerCase().includes("activation")
                    ? `A confirmation is waiting in ${INQUIRY_TO}. After that one click, inquiries arrive there.`
                    : `The inquiry could not be sent. Email ${INQUIRY_TO} directly.`
            )
        } catch {
            setStatus("idle")
            setNotice(`The inquiry could not be sent. Email ${INQUIRY_TO} directly.`)
        }
    }

    return (
        <section className="py-32 px-4 md:px-12 bg-black relative border-t border-white/5" id="contact">
            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-[0.1em] uppercase text-white mb-6">
                        INQUIRIES
                    </h2>
                    <p className="text-white/60 font-light text-lg max-w-xl mx-auto tracking-wide">
                        Available for global commercial assignments, feature films, and remote expeditions.
                    </p>
                </motion.div>

                <motion.form
                    initial={false}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    onSubmit={handleSubmit}
                    className="space-y-12 max-w-2xl mx-auto"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="relative pt-6">
                            <input
                                type="text"
                                required
                                className="peer w-full border-b border-white/20 bg-transparent pb-4 text-lg text-white placeholder-transparent transition-colors focus:border-white focus:outline-none"
                                id="name"
                                name="name"
                                placeholder="Name"
                            />
                            <label
                                htmlFor="name"
                                className="absolute left-0 top-6 text-xs uppercase tracking-[0.2em] text-white/40 transition-all peer-valid:top-0 peer-valid:text-white peer-focus:top-0 peer-focus:text-white"
                            >
                                Name
                            </label>
                        </div>

                        <div className="relative pt-6">
                            <input
                                type="email"
                                required
                                className="peer w-full border-b border-white/20 bg-transparent pb-4 text-lg text-white placeholder-transparent transition-colors focus:border-white focus:outline-none"
                                id="email"
                                name="email"
                                placeholder="Email"
                            />
                            <label
                                htmlFor="email"
                                className="absolute left-0 top-6 text-xs uppercase tracking-[0.2em] text-white/40 transition-all peer-valid:top-0 peer-valid:text-white peer-focus:top-0 peer-focus:text-white"
                            >
                                Email Address
                            </label>
                        </div>
                    </div>

                    <input
                        type="text"
                        name="company"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute left-[-9999px] h-0 w-0 opacity-0"
                    />

                    <div className="pt-2">
                        <label
                            htmlFor="message"
                            className="mb-4 block text-xs uppercase tracking-[0.2em] text-white/40"
                        >
                            Project Details
                        </label>
                        <textarea
                            required
                            rows={4}
                            className="h-32 w-full resize-none border-b border-white/20 bg-transparent pb-4 text-lg leading-relaxed text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                            id="message"
                            name="message"
                            placeholder="Project, dates, location"
                        />
                    </div>

                    <div className="flex flex-col items-center gap-4 pt-8">
                        <button
                            type="submit"
                            disabled={status === "sending" || status === "sent"}
                            className="w-full border border-white/20 px-12 py-4 text-sm uppercase tracking-[0.3em] text-white transition-colors duration-500 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {status === "sending" ? (
                                <span className="animate-pulse">Sending...</span>
                            ) : status === "sent" ? (
                                <span>Message Sent</span>
                            ) : (
                                "Submit Inquiry"
                            )}
                        </button>
                        {notice && (
                            <p className="max-w-md text-center text-sm leading-relaxed text-white/60">{notice}</p>
                        )}
                    </div>
                </motion.form>

                {/* Social Links Sub-footer */}
                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="mt-32 pt-12 border-t border-white/10 flex flex-col items-center gap-8"
                >
                    <p className="text-xs text-white/40 tracking-[0.3em] uppercase">Connect With Kim</p>
                    <div className="flex gap-10">
                        <a href="https://www.instagram.com/kimaswani/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-300">
                            <Instagram className="w-6 h-6" strokeWidth={1.5} />
                        </a>
                        <a href="https://www.youtube.com/@KimAswani" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-300">
                            <Youtube className="w-6 h-6" strokeWidth={1.5} />
                        </a>
                        <a href="https://www.facebook.com/kimaswani/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-300">
                            <Facebook className="w-6 h-6" strokeWidth={1.5} />
                        </a>
                        <a href={`mailto:kimaswani@gmail.com?subject=${predefinedSubject}&body=${predefinedBody}`} className="text-white/60 hover:text-white transition-colors duration-300">
                            <Mail className="w-6 h-6" strokeWidth={1.5} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
