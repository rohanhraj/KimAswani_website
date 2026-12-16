export function HeroBackground() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#0A0A0A]">
            <picture className="absolute inset-0 block h-full w-full">
                <source
                    type="image/avif"
                    srcSet="/images/hero-kolli-960.avif 960w, /images/hero-kolli.avif 1600w"
                    sizes="100vw"
                />
                <source
                    type="image/webp"
                    srcSet="/images/hero-kolli-960.webp 960w, /images/hero-kolli.webp 1600w"
                    sizes="100vw"
                />
                {/* Pre-sized stills skip the image optimizer so the first screen paints immediately. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/images/hero-kolli.webp"
                    alt="Aerial view of the Kolli Hills hairpin road through forest"
                    width={1600}
                    height={1200}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[62%_center] md:object-center"
                />
            </picture>

            {/* Slightly lighter on small screens. md+ keeps the original scrim. */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/36 via-transparent to-transparent md:from-black/55" />
            <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,10,10,0.78)_0%,rgba(10,10,10,0.64)_18%,rgba(10,10,10,0.38)_38%,rgba(10,10,10,0.12)_58%,transparent_76%)] md:bg-[linear-gradient(105deg,#0A0A0A_0%,rgba(10,10,10,0.88)_18%,rgba(10,10,10,0.55)_38%,rgba(10,10,10,0.18)_58%,transparent_76%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent md:h-[46%] md:via-[#0A0A0A]/50" />
            <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_100%,#0A0A0A_0%,transparent_58%)]" />
        </div>
    )
}
