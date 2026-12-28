import { ArrowRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"

interface CtaBannerProps {
  ctaT: TranslationDict["landing"]["ctaBanner"]
}

export function CtaBanner({ ctaT }: CtaBannerProps) {
  return (
    <section aria-label={ctaT.ariaLabel} className="w-full bg-background py-8 md:py-12">
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground px-8 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <img
            src="/hero-clouds.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/45 to-primary/25"
          />
          <h2 className="relative z-10 max-w-2xl font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl md:text-4xl leading-[1.12] text-balance">
            {ctaT.headline}
          </h2>
          <a
            href="https://wa.me/5493468535148"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 group inline-flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-7 min-h-[44px] text-sm font-medium shrink-0 self-start lg:self-center tap-press focus-ring hover:bg-card transition-colors"
          >
            {ctaT.cta}
            <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
