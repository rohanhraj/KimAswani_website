"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"

import { portfolioData, type PortfolioItem } from "@/data/portfolio"

const SLIDE_LIMIT = 5
const AUTOPLAY_MS = 7000
const SWIPE_THRESHOLD = 48

type Slide = PortfolioItem & { image: string }

function hasImage(item: PortfolioItem): item is Slide {
    return typeof item.image === "string" && item.image.length > 0
}

// The opening of portfolioData is the curated homepage set. Take the first few
// that already have a still, and leave the rest for the full archive.
const slides: Slide[] = portfolioData.filter(hasImage).slice(0, SLIDE_LIMIT)

function slideLabel(item: Slide, position: number, total: number) {
    return `${item.title}, ${position} of ${total}`
}

export function SelectedWorksSlideshow() {
    const total = slides.length
    const [index, setIndex] = useState(0)
    const [userPaused, setUserPaused] = useState(false)
    const [reduceMotion, setReduceMotion] = useState(false)
    const [motionReady, setMotionReady] = useState(false)
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const [holding, setHolding] = useState(false)
    const [hidden, setHidden] = useState(false)
    const [announcement, setAnnouncement] = useState("")
    const [missingImage, setMissingImage] = useState<Record<string, true>>({})

    const indexRef = useRef(0)
    const origin = useRef<{ x: number; y: number } | null>(null)
    const blockClick = useRef(false)
    const clearGesture = useRef<(() => void) | null>(null)
    const focusSlide = useRef(false)
    const activeLink = useRef<HTMLAnchorElement | null>(null)
    const regionRef = useRef<HTMLDivElement>(null)
    const usingMouse = useRef(false)

    indexRef.current = index

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        const apply = () => setReduceMotion(media.matches)
        apply()
        setMotionReady(true)
        media.addEventListener("change", apply)
        return () => media.removeEventListener("change", apply)
    }, [])

    useEffect(() => {
        const onVisibility = () => setHidden(document.hidden)
        onVisibility()
        document.addEventListener("visibilitychange", onVisibility)
        return () => document.removeEventListener("visibilitychange", onVisibility)
    }, [])

    useEffect(() => {
        return () => clearGesture.current?.()
    }, [])

    const canAutoplay =
        motionReady &&
        !reduceMotion &&
        !userPaused &&
        !hovered &&
        !focused &&
        !holding &&
        !hidden &&
        total > 1

    useEffect(() => {
        if (!canAutoplay) return
        const id = window.setInterval(() => {
            setIndex((current) => (current + 1) % total)
        }, AUTOPLAY_MS)
        return () => window.clearInterval(id)
    }, [canAutoplay, index, total])

    useLayoutEffect(() => {
        if (!focusSlide.current) return
        focusSlide.current = false
        activeLink.current?.focus()
    }, [index])

    if (total === 0) return null

    const show = (next: number, transferFocus: boolean) => {
        const wrapped = (next + total) % total
        if (wrapped === indexRef.current && !transferFocus) return
        if (transferFocus) focusSlide.current = true
        setIndex(wrapped)
        if (!transferFocus) setAnnouncement(slideLabel(slides[wrapped], wrapped + 1, total))
    }

    const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" && event.button !== 0) return
        clearGesture.current?.()
        blockClick.current = false
        origin.current = { x: event.clientX, y: event.clientY }
        setHolding(true)

        const finish = (upEvent: PointerEvent) => {
            window.removeEventListener("pointerup", finish)
            window.removeEventListener("pointercancel", finish)
            clearGesture.current = null
            const start = origin.current
            origin.current = null
            setHolding(false)
            if (!start) return
            const dx = upEvent.clientX - start.x
            const dy = upEvent.clientY - start.y
            if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return
            blockClick.current = true
            const delta = dx < 0 ? 1 : -1
            const next = (indexRef.current + delta + total) % total
            setIndex(next)
            setAnnouncement(slideLabel(slides[next], next + 1, total))
        }

        window.addEventListener("pointerup", finish)
        window.addEventListener("pointercancel", finish)
        clearGesture.current = () => {
            window.removeEventListener("pointerup", finish)
            window.removeEventListener("pointercancel", finish)
        }
    }

    const onClickCapture = (event: React.MouseEvent) => {
        if (!blockClick.current) return
        blockClick.current = false
        event.preventDefault()
        event.stopPropagation()
    }

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
        event.preventDefault()
        usingMouse.current = false
        setFocused(true)
        const delta = event.key === "ArrowRight" ? 1 : -1
        const active = document.activeElement
        const link = activeLink.current
        const focusWasInSlide = Boolean(link && active && (active === link || link.contains(active)))
        show(index + delta, focusWasInSlide)
    }

    const paused = reduceMotion || userPaused

    return (
        <div
            ref={regionRef}
            className="w-full"
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected works"
            onKeyDown={onKeyDown}
            onPointerDown={(event) => {
                if (event.pointerType !== "mouse") return
                usingMouse.current = true
                setFocused(false)
            }}
            onFocus={(event) => {
                const target = event.target
                if (target instanceof Element && target.matches(":focus-visible")) {
                    usingMouse.current = false
                    setFocused(true)
                }
            }}
            onBlur={(event) => {
                const next = event.relatedTarget
                if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
                    setFocused(false)
                }
            }}
            onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(true)
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setHovered(false)
            }}
        >
            <p className="sr-only" aria-live="polite" aria-atomic="true">
                {announcement}
            </p>

            <div
                className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10 bg-zinc-950 touch-pan-y sm:aspect-[16/10] lg:aspect-[16/9]"
                onPointerDown={onPointerDown}
                onClickCapture={onClickCapture}
                onDragStart={(event) => event.preventDefault()}
            >
                {slides.map((item, slideIndex) => {
                    const active = slideIndex === index
                    const credit = item.subtitle
                    return (
                        <div
                            key={item.id}
                            className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                                active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                            }`}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={slideLabel(item, slideIndex + 1, total)}
                            aria-hidden={!active}
                            inert={!active}
                        >
                            <Link
                                href={`/portfolio/${item.id}`}
                                ref={active ? activeLink : undefined}
                                tabIndex={active ? undefined : -1}
                                className="group relative block h-full w-full focus-visible:outline-none"
                            >
                                {item.image && !missingImage[item.id] ? (
                                    <Image
                                        src={item.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 92vw, 1200px"
                                        loading={slideIndex === 0 ? "eager" : "lazy"}
                                        draggable={false}
                                        onError={() =>
                                            setMissingImage((current) => ({ ...current, [item.id]: true }))
                                        }
                                        className="object-cover motion-safe:transition-transform motion-safe:duration-[1.5s] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.03]"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950">
                                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">
                                            Visual En Route
                                        </span>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.55)_18%,transparent_46%)]" />

                                <p
                                    aria-hidden="true"
                                    className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-heading text-[11px] font-medium tracking-[0.22em] text-white backdrop-blur-md sm:right-6 sm:top-6"
                                >
                                    {String(slideIndex + 1).padStart(2, "0")}
                                    <span className="text-white/35"> / {String(total).padStart(2, "0")}</span>
                                </p>

                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 hidden items-center justify-center opacity-0 transition-opacity duration-500 motion-safe:md:flex motion-safe:group-hover:opacity-100"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                                        <Play className="ml-0.5 h-5 w-5 text-white" fill="white" />
                                    </div>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-8">
                                    <span className="work-card-type mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-xs">
                                        {item.category}
                                    </span>
                                    <h3 className="work-card-type font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl md:text-4xl">
                                        {item.title}
                                    </h3>
                                    {credit ? (
                                        <p className="work-card-type mt-1 line-clamp-2 max-w-xl text-sm font-light text-white/75 sm:text-base">
                                            {credit}
                                        </p>
                                    ) : null}
                                </div>
                            </Link>
                        </div>
                    )
                })}
            </div>

            {total > 1 ? (
                <div className="mt-4 flex w-full items-center justify-between gap-3 sm:mt-5">
                    <div className="flex min-w-0 items-center" role="group" aria-label="Choose a work">
                        {slides.map((item, slideIndex) => {
                            const active = slideIndex === index
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-current={active ? "true" : undefined}
                                    aria-label={`Show ${item.title}`}
                                    onClick={() => show(slideIndex, false)}
                                    className="flex h-11 items-center px-1.5"
                                >
                                    <span
                                        className={`block h-px transition-all duration-500 motion-reduce:transition-none ${
                                            active ? "w-7 bg-white sm:w-9" : "w-3.5 bg-white/35 sm:w-5"
                                        }`}
                                    />
                                </button>
                            )
                        })}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            aria-pressed={paused}
                            disabled={reduceMotion}
                            aria-label={
                                reduceMotion
                                    ? "Slideshow paused for reduced motion"
                                    : userPaused
                                      ? "Play slideshow"
                                      : "Pause slideshow"
                            }
                            onClick={() => setUserPaused((current) => !current)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:bg-white hover:text-black disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white"
                        >
                            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" fill="currentColor" />}
                        </button>
                        <button
                            type="button"
                            aria-label="Previous work"
                            onClick={() => show(index - 1, false)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:bg-white hover:text-black"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next work"
                            onClick={() => show(index + 1, false)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:bg-white hover:text-black"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}
