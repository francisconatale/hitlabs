"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"

interface HeroProps {
  heroT: TranslationDict["landing"]["hero"]
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function Hero({ heroT }: HeroProps) {
  return (
    <section className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-background pt-28 sm:pt-32 pb-6 sm:pb-8 md:pb-10">
      {/* Top dithered clouds in Sangre Pura palette (Rojo sangre pastel, Cemento & Hueso) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        className="absolute inset-x-0 top-0 h-[84vh] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src="/hero-clouds.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Seamless fade into solid Hueso background behind headline */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-background via-background/75 to-transparent" />
      </motion.div>

      {/* Main centered headline, value proposition & CTAs */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center text-center my-auto pt-4 sm:pt-8 md:pt-12">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
          className="font-display font-medium tracking-tighter text-foreground text-5xl sm:text-7xl md:text-8xl leading-[0.85] max-w-5xl"
        >
          {heroT.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT }}
          className="mt-6 md:mt-8 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-muted-foreground"
        >
          {heroT.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE_OUT }}
          className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4"
        >
          <a
            href="https://wa.me/5493468535148"
            target="_blank"
            rel="noopener noreferrer"
            className="group btn-primary-pill px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base"
          >
            {heroT.ctaPrimary}
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform md:group-hover:translate-x-0.5" />
          </a>
          <a href="#proyectos" className="link-editorial text-sm sm:text-base">
            {heroT.ctaSecondary}
          </a>
        </motion.div>
      </div>

      {/* Subtle scroll cue connecting Hero to StudioIntro */}
      <motion.a
        href="#studio-intro-title"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: EASE_OUT }}
        className="relative z-10 mx-auto mt-10 md:mt-6 inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors focus-ring rounded-full px-3 py-1"
      >
        <span>{heroT.scrollToExplore}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
      </motion.a>
    </section>
  )
}
