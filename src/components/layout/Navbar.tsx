"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const links = [
    { href: "/", label: "Home" },
    { href: "/portfolio", label: "Works" },
    { href: "/achievements", label: "Achievements" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
]

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24)
        }
        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        setOpen(false)
    }, [pathname])

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : ""
        const main = document.querySelector("main")
        if (main) {
            if (open) main.setAttribute("inert", "")
            else main.removeAttribute("inert")
        }
        return () => {
            document.body.style.overflow = ""
            main?.removeAttribute("inert")
        }
    }, [open])

    useEffect(() => {
        if (!open) return
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    return (
        <>
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                open ? "bg-[#0A0A0A]" : scrolled ? "border-b border-white/10 bg-black/80 backdrop-blur-md" : "bg-gradient-to-b from-black/50 to-transparent"
            }`}
        >
            <div className="flex items-center justify-between gap-4 px-5 pt-[max(0.85rem,env(safe-area-inset-top))] pb-3.5 sm:px-10 md:px-16 lg:px-24">
                <Link
                    href="/"
                    className="text-[11px] font-bold uppercase tracking-[0.28em] text-white md:hidden"
                >
                    Kim Aswani
                </Link>

                <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
                    {links.map((link) => (
                        <NavLink key={link.href} href={link.href} label={link.label} active={isActive(pathname, link.href)} />
                    ))}
                </nav>

                <button
                    type="button"
                    className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>
        </header>

        {open && (
            <nav
                id="mobile-nav"
                aria-label="Mobile"
                className="fixed inset-0 z-40 flex flex-col bg-[#0A0A0A] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 md:hidden"
            >
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="border-b border-white/10 py-4 font-heading text-3xl font-black uppercase tracking-tight text-white"
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        )}
        </>
    )
}

function isActive(pathname: string, href: string) {
    if (href === "/") return pathname === "/"
    if (href.startsWith("/#")) return false
    return pathname === href || pathname.startsWith(`${href}/`)
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className="group relative text-sm font-bold uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white aria-[current=page]:text-white"
        >
            {label}
            <span className={`absolute -bottom-2 left-0 h-px bg-white transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
        </Link>
    )
}
