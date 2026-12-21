"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"

interface SiteFooterProps {
  footerT: TranslationDict["landing"]["footer"]
  commonT: TranslationDict["common"]
}

const socialLinks = [
  { href: "https://instagram.com/hit_labs", label: "IG" },
  { href: "https://linkedin.com/company/hitslabs", label: "LI" },
]

export function SiteFooter({ footerT, commonT }: SiteFooterProps) {
  return (
    <footer
      id="home-contact"
      className="relative w-full overflow-hidden bg-background text-foreground pt-20 md:pt-28 pb-10 md:pb-12"
    >
      {/* Dithered clouds: dense behind headline, dissolving into Hueso toward the bottom */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/hero-clouds.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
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

        <div className="mt-24 md:mt-32 pt-6 border-t border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
            className="touch-target inline-flex items-start focus-ring rounded-sm cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="block aspect-[3/2] h-12 md:h-14 bg-primary"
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

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-widest uppercase text-muted-foreground">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center md:hover:text-foreground focus-ring rounded-sm transition-colors"
              >
                {social.label}
              </a>
            ))}
            <Link href="#" className="touch-target inline-flex items-center md:hover:text-foreground focus-ring rounded-sm transition-colors">
              {commonT.privacy}
            </Link>
            <Link href="#" className="touch-target inline-flex items-center md:hover:text-foreground focus-ring rounded-sm transition-colors">
              {commonT.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
