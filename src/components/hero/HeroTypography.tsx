import { cn } from "@/lib/utils"

export function HeroTypography({ className }: { className?: string }) {
    return (
        <div className={cn("relative h-full w-full", className)}>
            <div className="pointer-events-none absolute bottom-[max(1.75rem,env(safe-area-inset-bottom))] left-5 right-5 flex max-w-7xl flex-col items-start sm:bottom-14 sm:left-16 sm:right-auto md:bottom-16 md:left-24 lg:left-32">
                <h1 className="hero-rise pointer-events-auto flex flex-col font-heading text-[2.6rem] font-black uppercase leading-none tracking-tighter text-white min-[380px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                    <span>Aerial</span>
                    <span className="mt-1 font-serif text-[0.92em] font-normal italic tracking-normal text-primary">
                        Visionary.
                    </span>
                </h1>

                <div className="hero-rise hero-rise-2 mt-3 w-40 mix-blend-screen sm:mt-5 sm:w-56 md:mt-6 md:w-72 lg:w-96">
                    <video
                        src="/videos/signature.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label="Kim Aswani signature"
                        className="h-auto w-full grayscale contrast-150 brightness-90"
                    />
                </div>

                <div className="hero-rise hero-rise-3 pointer-events-auto mt-5 max-w-sm border-l-2 border-primary pl-4 sm:mt-7 sm:max-w-md sm:pl-6 md:mt-8 md:max-w-lg">
                    <p className="text-sm font-light tracking-wide text-white/85 sm:text-base md:text-lg">
                        Kim Aswani is pushing the boundaries of drone cinematography.
                        <span className="mt-1 block">Capturing the world from impossible angles.</span>
                    </p>
                </div>
            </div>

            <div className="absolute bottom-16 right-8 top-1/4 hidden flex-col items-center justify-center opacity-70 md:right-12 md:flex">
                <div className="relative h-full w-px overflow-hidden bg-white/10">
                    <div className="hero-scan-line h-1/5 w-full bg-gradient-to-b from-transparent via-white to-transparent" />
                </div>
            </div>
        </div>
    )
}
