import HomeContent from "@/components/HomeContent"

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-kolli-960.avif"
        type="image/avif"
        media="(max-width: 960px)"
      />
      <link
        rel="preload"
        as="image"
        href="/images/hero-kolli.avif"
        type="image/avif"
        media="(min-width: 961px)"
      />
      <HomeContent />
    </>
  )
}
