"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function MediaAppearances() {
    return (
        <section className="relative w-full bg-[#050505] text-[#FAFAFA] py-24 md:py-32 px-4 sm:px-6 md:px-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-16">

                {/* Header */}
                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div className="flex flex-col gap-4">
                        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter">
                            Workshops &<br />
                            <span className="text-zinc-600 italic font-serif font-light">Appearances.</span>
                        </h2>
                        <p className="max-w-lg text-zinc-400 font-light text-base md:text-lg">
                            Sharing expertise globally through masterclasses, media features, and public installations.
                        </p>
                    </div>
                </motion.div>

                {/* News & Podcasts (Bento Box / List) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">

                    {/* Workshops Block */}
                    <motion.div
                        initial={false}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="col-span-1 md:col-span-7 bg-zinc-900/50 border border-white/5 rounded-2xl p-8 md:p-12"
                    >
                        <h3 className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase mb-8">
                            Recent Masterclasses
                        </h3>

                        <div className="flex flex-col gap-6">
                            {[
                                { title: "Police Dept Drone Seminar", year: "2025", desc: "Specialized tactical and surveillance drone operations.", link: "https://www.instagram.com/stories/highlights/18070502852388087/" },
                                { title: "Mysore University Workshop", year: "2024", desc: "Intro to aerial cinematography and safety norms.", link: "https://www.instagram.com/stories/archive/18057347440830873/" },
                                { title: "Mysore University, guest faculty", year: "2023", desc: "Guest faculty for visual communication students." }
                            ].map((item, i) => (
                                item.link ? (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" key={i} className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-4 border-b border-white/5 hover:border-white/20 transition-colors cursor-pointer block">
                                        <div className="flex flex-col">
                                            <h4 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors flex items-center gap-2">
                                                {item.title}
                                                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors group-hover:-translate-y-1 group-hover:translate-x-1" />
                                            </h4>
                                            <p className="text-zinc-500 font-light mt-1 text-sm">{item.desc}</p>
                                        </div>
                                        <span className="text-zinc-600 font-mono mt-2 sm:mt-0">{item.year}</span>
                                    </a>
                                ) : (
                                    <div key={i} className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-4 border-b border-white/5 hover:border-white/20 transition-colors cursor-pointer">
                                        <div className="flex flex-col">
                                            <h4 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                                                {item.title}
                                            </h4>
                                            <p className="text-zinc-500 font-light mt-1 text-sm">{item.desc}</p>
                                        </div>
                                        <span className="text-zinc-600 font-mono mt-2 sm:mt-0">{item.year}</span>
                                    </div>
                                )
                            ))}
                        </div>
                    </motion.div>

                    {/* News & Press Block */}
                    <motion.div
                        initial={false}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="col-span-1 md:col-span-5 bg-zinc-900/50 border border-white/5 rounded-2xl p-8 md:p-12 flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase mb-8">
                                Press & Podcasts
                            </h3>

                            <div className="flex flex-col gap-8">
                                <Link href="/achievements#records" className="group block cursor-pointer">
                                    <h4 className="flex items-center gap-2 text-lg font-bold uppercase tracking-tight text-white">
                                        Karnataka Tourism Awards 2026
                                        <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-colors group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                                    </h4>
                                    <p className="mt-2 text-sm text-zinc-500">Best Influencer. Certificate of Excellence, presented on World Tourism Day in Bengaluru.</p>
                                </Link>
                                <a href="https://www.youtube.com/watch?v=QlyOS5S3wVk&t=44s" target="_blank" rel="noopener noreferrer" className="group cursor-pointer block">
                                    <h4 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
                                        Uncharted Angles Podcast
                                        <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </h4>
                                    <p className="text-zinc-500 text-sm mt-2">Discussing the evolution of drone tech in commercial advertising.</p>
                                </a>
                                {[
                                    {
                                        title: "Guinness World Record, Kodagu 2024",
                                        desc: "Aerial coverage of the largest field hockey tournament in Kodagu.",
                                        href: "https://www.instagram.com/reel/C6DmDOFS1XZ/"
                                    },
                                    {
                                        title: "Guinness World Record, Mysore Dasara 2025",
                                        desc: "Member of the 3,000-drone show forming the world's largest mammal in the sky.",
                                        href: "https://www.instagram.com/p/DPORhgbEq93/"
                                    },
                                    {
                                        title: "Guinness World Record, Ecological Restoration 2026",
                                        desc: "Bengaluru Urban Ecological Restoration Mission. Most plants planted by a team in 12 hours.",
                                        href: "https://www.instagram.com/stories/highlights/18101138486167572/"
                                    },
                                    {
                                        title: "Mysuru Dasara 2026",
                                        desc: "Aerial capture of India's national bird, the peacock, formed by 3,473 drones.",
                                        href: "https://www.instagram.com/p/Denw-xKguPq/"
                                    }
                                ].map((item) => (
                                    <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="group cursor-pointer block">
                                        <h4 className="text-lg font-bold uppercase tracking-tight text-white flex items-center gap-2">
                                            {item.title}
                                            <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-600 group-hover:text-white transition-colors group-hover:-translate-y-1 group-hover:translate-x-1" />
                                        </h4>
                                        <p className="text-zinc-500 text-sm mt-2">{item.desc}</p>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
