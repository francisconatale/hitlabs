import { ArrowUpRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface FaqSectionProps {
  faqT: TranslationDict["landing"]["faq"]
}

const WHATSAPP_URL = "https://wa.me/5493468535148"

export function FaqSection({ faqT }: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-title"
      className="relative w-full bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <FadeIn
          duration={0.7}
          yOffset={24}
          className="lg:col-span-4 lg:sticky lg:top-28"
        >
          <h2
            id="faq-title"
            className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.03] text-balance"
          >
            {faqT.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs">
            {faqT.subtitle}
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group link-editorial mt-5 gap-1.5 text-sm sm:text-base"
          >
            {faqT.cta}
            <ArrowUpRight
              className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </FadeIn>

        <div className="lg:col-span-8">
          {faqT.items.map((item, index) => (
            <FadeIn
              key={item.question}
              delay={index * 0.05}
              duration={0.6}
              yOffset={18}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-7 border-t border-border last:border-b items-baseline"
            >
              <span
                aria-hidden="true"
                className="sm:col-span-1 font-display text-xs font-medium tabular-nums text-muted-foreground"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="sm:col-span-5 font-display font-medium tracking-[-0.02em] text-lg sm:text-xl leading-snug text-foreground">
                {item.question}
              </h3>
              <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
