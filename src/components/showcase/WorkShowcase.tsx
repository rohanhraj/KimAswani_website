"use client"

import { motion } from "framer-motion"
import Link from "next/link"

import { SelectedWorksSlideshow } from "@/components/showcase/SelectedWorksSlideshow"

export function WorkShowcase() {
    return (
        <section
            id="selected-works"
            aria-labelledby="selected-works-heading"
            className="relative z-10 w-full overflow-hidden bg-background px-4 py-24 sm:px-6 md:px-8 md:py-32"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-10 md:gap-16">

                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-4"
                >
                    <h2
                        id="selected-works-heading"
                        className="font-heading text-4xl font-black uppercase tracking-tighter text-foreground md:text-5xl lg:text-6xl"
                    >
                        Selected<br />
                        <span className="font-serif text-muted-foreground italic font-light">Works.</span>
                    </h2>
                    <p className="max-w-lg text-base font-light text-muted-foreground md:text-lg">
                        A curated collection of aerial cinematography pushing the limits of perspective and motion.
                    </p>
                </motion.div>

                <SelectedWorksSlideshow />

                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex w-full justify-center"
                >
                    <Link href="/portfolio" className="group relative inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-widest text-white transition-colors duration-500 hover:bg-white hover:text-black">
                        <span>View Full Archive</span>
                        <div className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </div>
                    </Link>
                </motion.div>

            </div>
        </section>
    )
}
