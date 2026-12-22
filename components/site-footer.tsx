"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Instagram, Linkedin } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface SiteFooterProps {
  footerT: TranslationDict["landing"]["footer"]
}

const socialLinks = [
  { href: "https://instagram.com/sangrepura.labs", label: "Instagram", icon: Instagram },
  { href: "https://linkedin.com/company/hitslabs", label: "LinkedIn", icon: Linkedin },
]

export function SiteFooter({ footerT }: SiteFooterProps) {
  return (
    <footer
      id="home-contact"
      className="relative w-full overflow-hidden bg-background text-foreground pt-20 md:pt-28 pb-10 md:pb-12"
    >
      {/* Dithered clouds: dense behind headline, dissolving into Hueso toward the bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="/hero-clouds.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn duration={0.7} yOffset={24}>
          <h2 className="max-w-xl font-display font-medium tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-[1.02] text-foreground">
            {footerT.headline}
          </h2>
          <a
            href="https://wa.me/5493468535148"
            target="_blank"
            rel="noopener noreferrer"
            className="group btn-primary-pill mt-8 md:mt-10 px-6 py-3.5 text-sm sm:text-base"
          >
            {footerT.cta}
            <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
          </a>
        </FadeIn>

        <FadeIn
          delay={0.1}
          duration={0.7}
          yOffset={16}
          className="mt-20 md:mt-28 pt-8 border-t border-border/70 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Volver arriba"
              className="touch-target inline-flex items-start focus-ring rounded-sm cursor-pointer mr-2"
            >
              <span
                aria-hidden="true"
                className="block aspect-[3/2] h-11 md:h-12 bg-primary"
                style={{
                  maskImage: "url('/sangrepura-bold.png')",
                  WebkitMaskImage: "url('/sangrepura-bold.png')",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "left center",
                  WebkitMaskPosition: "left center",
                }}
              />
            </button>

            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-foreground/80 hover:text-foreground hover:border-foreground tap-press focus-ring transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/como-trabajamos"
              className="inline-flex items-center justify-center rounded-full border border-border px-5 min-h-[44px] text-sm font-medium text-foreground hover:border-foreground tap-press focus-ring transition-colors"
            >
              Cómo trabajamos
            </a>
            <a
              href="https://wa.me/5493468535148"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-6 min-h-[44px] text-sm font-medium tap-press focus-ring hover:opacity-90 transition-opacity"
            >
              Contactar
            </a>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}
