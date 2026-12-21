import { Plus } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface FaqSectionProps {
  faqT: TranslationDict["landing"]["faq"]
}

export function FaqSection({ faqT }: FaqSectionProps) {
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

        <FadeIn delay={0.1} duration={0.7} yOffset={24} className="lg:col-span-8">
          <div className="border-t border-border">
            {faqT.items.map((item) => (
              <details key={item.question} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 md:py-6 text-base sm:text-lg font-medium tracking-[-0.01em] text-foreground [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <Plus
                    className="mt-0.5 w-5 h-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 md:pb-6 pr-8 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
