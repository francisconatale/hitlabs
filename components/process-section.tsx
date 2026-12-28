"use client"

import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface ProcessSectionProps {
  featuresT: TranslationDict["features"]
}

const CARD_STAGGER = [
  "w-[78%] max-w-[320px] self-start lg:w-auto lg:max-w-none lg:self-auto lg:mt-8",
  "w-[78%] max-w-[320px] self-end lg:w-auto lg:max-w-none lg:self-auto lg:mt-0",
  "w-[78%] max-w-[320px] self-start lg:w-auto lg:max-w-none lg:self-auto lg:mt-10",
] as const
const CARD_TILTS = [
  "-rotate-1 md:hover:rotate-0",
  "rotate-1 md:hover:rotate-0",
  "-rotate-1 md:hover:rotate-0",
] as const

export function ProcessSection({ featuresT }: ProcessSectionProps) {
  const steps = featuresT.steps

  return (
    <section
      id="como-trabajamos"
      aria-labelledby="process-title"
      className="relative w-full scroll-mt-24 bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeIn duration={0.7} yOffset={24} className="max-w-2xl mx-auto text-center">
          <h2
            id="process-title"
            className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
          >
            {featuresT.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed text-balance">
            {featuresT.subtitle}
          </p>
        </FadeIn>

        <div className="relative mt-12 md:mt-16">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 180"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-x-12 top-16 h-36 w-[calc(100%-6rem)] text-border"
          >
            <motion.path
              d="M 40 120 Q 260 15 500 50 T 960 125"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 320 420"
            fill="none"
            preserveAspectRatio="none"
            className="lg:hidden pointer-events-none absolute inset-0 h-full w-full text-border"
          >
            <motion.path
              d="M 95 65 C 225 95, 265 150, 225 210 C 185 270, 70 295, 105 360"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="relative flex flex-col gap-7 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
            {steps.map((step, index) => {
              const isFinal = index === steps.length - 1
              const staggerClass = CARD_STAGGER[index] ?? ""
              const tiltClass = CARD_TILTS[index] ?? ""

              return (
                <FadeIn
                  key={step.title}
                  delay={index * 0.12}
                  duration={0.65}
                  yOffset={28}
                  className={staggerClass}
                >
                  <article
                    className={
                      isFinal
                        ? `rounded-2xl bg-primary text-primary-foreground p-5 sm:p-6 lg:p-9 flex flex-col justify-between lg:min-h-[260px] transition-transform duration-300 md:hover:-translate-y-1.5 ${tiltClass}`
                        : `rounded-2xl bg-card border border-border text-foreground p-5 sm:p-6 lg:p-9 flex flex-col justify-between lg:min-h-[260px] transition-transform duration-300 md:hover:-translate-y-1.5 ${tiltClass}`
                    }
                  >
                    <div>
                      <span
                        aria-hidden="true"
                        className={
                          isFinal
                            ? "inline-flex w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-background text-foreground font-display font-medium text-xs lg:text-sm items-center justify-center tabular-nums"
                            : "inline-flex w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-primary text-primary-foreground font-display font-medium text-xs lg:text-sm items-center justify-center tabular-nums"
                        }
                      >
                        0{index + 1}
                      </span>

                      <h3 className="mt-4 lg:mt-6 font-display font-medium tracking-[-0.025em] text-lg sm:text-xl lg:text-2xl leading-[1.15]">
                        {step.title}
                      </h3>

                      <p
                        className={
                          isFinal
                            ? "mt-2 lg:mt-3 text-sm lg:text-base text-primary-foreground/85 leading-relaxed"
                            : "mt-2 lg:mt-3 text-sm lg:text-base text-muted-foreground leading-relaxed"
                        }
                      >
                        {step.description}
                      </p>
                    </div>

                    {isFinal && (
                      <div className="mt-5 lg:mt-7">
                        <a
                          href="#home-contact"
                          className="group inline-flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-6 min-h-[44px] text-sm font-medium tap-press focus-ring hover:bg-card transition-colors"
                        >
                          {featuresT.cta}
                          <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    )}
                  </article>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
