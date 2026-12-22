"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Instagram, Linkedin } from "lucide-react"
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
      className="relative w-full min-h-[240px] md:min-h-[300px] flex flex-col justify-end overflow-hidden bg-background text-foreground pt-24 md:pt-32 pb-10 md:pb-12"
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
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background via-background/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </motion.div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeIn
          delay={0.05}
          duration={0.6}
          yOffset={16}
          className="pt-6 md:pt-8 border-t border-border/70 flex items-center justify-between gap-4 pr-14 sm:pr-16 lg:pr-0"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={footerT.backToTop}
            className="touch-target inline-flex items-center focus-ring rounded-sm cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="block aspect-[3/2] h-10 md:h-11 bg-primary"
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
        </FadeIn>
      </div>
    </footer>
  )
}
