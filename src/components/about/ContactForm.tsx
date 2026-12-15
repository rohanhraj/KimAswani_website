"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Instagram, Youtube, Facebook, Mail } from "lucide-react"

const predefinedSubject = encodeURIComponent("Inquiry: Aerial Cinematography Services")
const predefinedBody = encodeURIComponent(`Hi Kim,

I am reaching out to inquire about your aerial cinematography services for an upcoming project.

Project, dates, location:

Looking forward to hearing from you.`)

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        const formData = new FormData(e.currentTarget)
        const name = formData.get("name")
        const email = formData.get("email")
        const message = formData.get("message")

        // Format the email body cleanly with all provided details
        const formattedBody = `Hi Kim,

I have submitted an inquiry via your website. Here are the details:

Message/Details:
${message}

Sender Information:
Name: ${name}
Email: ${email}
`
        
        const mailtoLink = `mailto:kimaswani@gmail.com?subject=${encodeURIComponent(`Website Inquiry from ${name}`)}&body=${encodeURIComponent(formattedBody)}`
        window.location.href = mailtoLink

        setTimeout(() => {
            setIsSubmitting(false)
            setIsSuccess(true)
            // Reset form success state after a delay
            setTimeout(() => setIsSuccess(false), 5000)
            const form = e.target as HTMLFormElement;
            form.reset();
        }, 1500)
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

                    <div className="flex justify-center pt-8">
                        <button
                            type="submit"
                            disabled={isSubmitting || isSuccess}
                            className="w-full border border-white/20 px-12 py-4 text-sm uppercase tracking-[0.3em] text-white transition-colors duration-500 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {isSubmitting ? (
                                <span className="animate-pulse">Sending...</span>
                            ) : isSuccess ? (
                                <span>Message Sent</span>
                            ) : (
                                "Submit Inquiry"
                            )}
                        </button>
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
