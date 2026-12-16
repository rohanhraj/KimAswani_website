"use client"

import { motion } from "framer-motion"
import Image from "next/image"

type HighlightItem = {
    title: string
    description: string
    imageSrc?: string
    href?: string
    span_cols: string
    aspect: string
    preserveColor?: boolean
    objectPosition?: string
}

export function RecordsGallery() {
    const highlightItems: HighlightItem[] = [
        {
            title: "Best Influencer, 2026",
            description: "Certificate of Excellence at the Karnataka Tourism Awards, for contribution to tourism in Karnataka. Presented on World Tourism Day, 27 September 2026, at Anatya Palace Grounds, Bengaluru.",
            imageSrc: "/images/achievements/karnataka-tourism-best-influencer-2026.jpg",
            span_cols: "lg:col-span-1",
            aspect: "aspect-[9/16]",
            preserveColor: true
        },
        {
            title: "Guinness World Record, Kodagu 2024",
            description: "Aerial coverage of the largest field hockey tournament in Kodagu.",
            imageSrc: "/thumbnails/GWR 1 .png",
            href: "https://www.instagram.com/reel/C6DmDOFS1XZ/",
            span_cols: "lg:col-span-2",
            aspect: "aspect-[21/9]",
            preserveColor: true
        },
        {
            title: "Guinness World Record, Mysore Dasara 2025",
            description: "Member of the 3,000-drone show forming the world's largest mammal in the sky.",
            imageSrc: "/thumbnails/GWR 2.png",
            href: "https://www.instagram.com/p/DPORhgbEq93/",
            span_cols: "lg:col-span-1",
            aspect: "aspect-[4/5]",
            preserveColor: true
        },
        {
            title: "Guinness World Record, Ecological Restoration 2026",
            description: "Participated in the Bengaluru Urban Ecological Restoration Mission 2026–2030, associated with the record for most plants planted by a team in 12 hours.",
            href: "https://www.instagram.com/stories/highlights/18101138486167572/",
            span_cols: "lg:col-span-1",
            aspect: "aspect-[4/5]"
        },
        {
            title: "Mysuru Dasara 2026",
            description: "Captured the aerial formation of India's national bird, the peacock, created by 3,473 drones at a Guinness World Record event.",
            href: "https://www.instagram.com/p/Denw-xKguPq/",
            span_cols: "lg:col-span-1",
            aspect: "aspect-video"
        },
        {
            title: "Univ. of Mysore Drone Workshops",
            description: "Invited for Drone Workshops for 100+ students and faculty.",
            imageSrc: "/images/achievements/Mysore Uni Drone Workshop /Mysore Uni Drone Workshop 2.jpg",
            span_cols: "lg:col-span-1",
            aspect: "aspect-[4/5]"
        },
        {
            title: "Police Wireless Training Institute",
            description: "Conducted a Drone Workshop for 28 Police Officers.",
            imageSrc: "/images/achievements/police department/Police_department.jpeg",
            span_cols: "lg:col-span-2",
            aspect: "aspect-video"
        },
        {
            title: "Drone Enthusiasts Network",
            description: "Founder of a Network with 300+ pilots across Karnataka.",
            imageSrc: "/images/achievements/university_workshop/students.JPG",
            span_cols: "lg:col-span-1",
            aspect: "aspect-square"
        },
        {
            title: "Social Media Impact",
            description: "Over 60M Views on Pexels and 500K Followers on Instagram.",
            imageSrc: "/images/achievements/article.jpeg",
            span_cols: "lg:col-span-2",
            aspect: "aspect-[16/7]",
            objectPosition: "object-top"
        }
    ]

    return (
        <section id="records" className="py-32 w-full bg-[#0A0A0A] px-8 sm:px-16 md:px-24 border-b border-zinc-900">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">
                        Records & Impact.
                    </h2>
                    <p className="mt-6 text-zinc-400 max-w-2xl text-lg font-light leading-relaxed">
                        A curation of unprecedented aerial scale operations, official certifications, and workshops transferring knowledge to the next generation of drone pilots. Look closely at the records broken and the minds inspired.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 items-start md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {highlightItems.map((item, i) => {
                        const card = (
                            <>
                                {item.imageSrc && (
                                    <div className={`relative block w-full overflow-hidden ${item.aspect}`}>
                                        {!item.preserveColor && (
                                            <div className="absolute inset-0 z-10 bg-black/40 transition-colors duration-700 group-hover:bg-transparent" />
                                        )}
                                        <Image
                                            src={item.imageSrc}
                                            alt={item.title}
                                            fill
                                            className={`scale-100 object-cover transition-transform duration-1000 ease-out group-hover:scale-105 ${item.preserveColor ? "" : "grayscale-[0.5] group-hover:grayscale-0"} ${item.objectPosition || "object-center"}`}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                )}

                                <div className={`relative z-20 flex w-full flex-col justify-end ${item.imageSrc ? "mt-4" : "border border-white/10 p-6"}`}>
                                    <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">
                                        {item.title}
                                    </h3>
                                    <div className="h-[1px] w-12 bg-zinc-700 my-4 transform origin-left transition-all duration-500 group-hover:w-full group-hover:bg-white" />
                                    <p className="text-zinc-400 font-light pr-4 text-sm md:text-base leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </>
                        )

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className={`group relative flex flex-col overflow-hidden bg-black ${item.span_cols}`}
                            >
                                {item.href ? (
                                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex flex-col">
                                        {card}
                                    </a>
                                ) : card}
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
