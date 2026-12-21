import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"

interface HeroProps {
  heroT: TranslationDict["landing"]["hero"]
}

export function Hero({ heroT }: HeroProps) {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden bg-background pt-32 pb-16 md:pb-24">
      {/* Top dithered clouds in Pura Sangre palette (Rojo sangre pastel, Cemento & Hueso) */}
      <div className="absolute inset-x-0 top-0 h-[66vh] pointer-events-none overflow-hidden" aria-hidden="true">
        <Image
          src="/hero-clouds.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Seamless fade into solid Hueso background behind headline */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/75 to-transparent" />
      </div>

      {/* Main centered headline, value proposition & CTA */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center text-center my-auto pt-12">
        <h1 className="font-[family-name:var(--font-display)] font-medium tracking-tighter text-foreground text-5xl sm:text-7xl md:text-8xl leading-[0.85] max-w-4xl">
          {heroT.headline}
        </h1>

        <p className="mt-6 md:mt-8 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-muted-foreground">
          {heroT.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#home-contact"
            className="group touch-target inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-medium md:hover:opacity-90 tap-press focus-ring transition-opacity"
          >
            {heroT.ctaPrimary}
            <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/proyectos"
            className="touch-target inline-flex items-center text-xs sm:text-sm font-medium text-foreground underline underline-offset-4 decoration-foreground/40 md:hover:text-primary md:hover:decoration-primary tap-surface focus-ring transition-colors"
          >
            {heroT.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  )
}
