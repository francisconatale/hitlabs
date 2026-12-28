"use client"

import { useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface FaqSectionProps {
  faqT: TranslationDict["landing"]["faq"]
}

const WHATSAPP_URL = "https://wa.me/5493468535148"

export function FaqSection({ faqT }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      aria-labelledby="faq-title"
      className="relative w-full bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeIn duration={0.7} yOffset={24} className="max-w-2xl mx-auto text-center">
          <h2
            id="faq-title"
            className="font-display font-medium tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
          >
            {faqT.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed text-balance">
            {faqT.subtitle}
          </p>
        </FadeIn>

        <div className="max-w-3xl mx-auto mt-10 md:mt-14 flex flex-col gap-3.5">
          {faqT.items.map((item, index) => {
            const isOpen = openIndex === index
            const buttonId = `faq-trigger-${index}`
            const panelId = `faq-panel-${index}`

            return (
              <FadeIn
                key={item.question}
                delay={index * 0.05}
                duration={0.55}
                yOffset={16}
              >
                <div
                  className={
                    isOpen
                      ? "rounded-2xl bg-card border border-primary/40 transition-colors duration-200"
                      : "rounded-2xl bg-card border border-border hover:border-foreground/25 transition-colors duration-200"
                  }
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 sm:px-7 sm:py-5 flex items-center justify-between gap-4 text-left min-h-[56px] rounded-2xl focus-ring cursor-pointer"
                  >
                    <span className="font-display font-medium tracking-[-0.02em] text-base sm:text-lg leading-snug text-foreground">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={
                        isOpen
                          ? "w-5 h-5 shrink-0 text-primary rotate-180 transition-transform duration-300"
                          : "w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-300"
                      }
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 sm:px-7 sm:pb-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group link-editorial gap-1.5 text-sm sm:text-base"
          >
            {faqT.cta}
            <ArrowUpRight
              className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
