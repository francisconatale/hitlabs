"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Plus } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface FaqSectionProps {
  faqT: TranslationDict["landing"]["faq"]
}

export function FaqSection({ faqT }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="faq-title"
      className="relative w-full bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <FadeIn duration={0.7} yOffset={24} className="lg:col-span-4">
          <h2
            id="faq-title"
            className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
          >
            {faqT.title}
          </h2>
        </FadeIn>

        <div className="lg:col-span-8 border-t border-border">
          {faqT.items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <FadeIn
                key={item.question}
                delay={index * 0.06}
                duration={0.7}
                yOffset={20}
                className="border-b border-border"
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-trigger-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 rounded-sm py-5 text-left text-base font-medium tracking-[-0.01em] text-foreground focus-ring sm:text-lg md:py-6"
                  >
                    <span>{item.question}</span>
                    <Plus
                      className={`mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <motion.div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base md:pb-6">
                    {item.answer}
                  </p>
                </motion.div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
