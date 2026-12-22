import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface ProcessSectionProps {
  featuresT: TranslationDict["features"]
  commitmentsT: TranslationDict["landing"]["commitments"]
}

export function ProcessSection({ featuresT, commitmentsT }: ProcessSectionProps) {
  const steps = [
    featuresT.items.fast,
    featuresT.items.security,
    featuresT.items.global,
    featuresT.items.analytics,
  ]

  return (
    <section
      id="servicios"
      aria-labelledby="process-title"
      className="relative w-full scroll-mt-24 bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn duration={0.7} yOffset={24}>
          <p className="eyebrow">{featuresT.badge}</p>
          <h2
            id="process-title"
            className="mt-3 max-w-3xl font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
          >
            {featuresT.headline}
          </h2>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 md:gap-x-10">
          {steps.map((step, index) => (
            <FadeIn
              key={step.title}
              delay={index * 0.08}
              duration={0.7}
              yOffset={24}
              className="border-t border-border pt-5"
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-medium tracking-[-0.01em] text-primary"
              >
                0{index + 1}
              </span>
              <h3 className="mt-2 font-display font-medium tracking-[-0.02em] text-xl md:text-2xl text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 md:mt-20 border-t border-border pt-8 md:pt-10">
          <h3 className="eyebrow">{commitmentsT.title}</h3>
          <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {commitmentsT.items.map((item, index) => (
              <FadeIn key={item.label} delay={index * 0.08} duration={0.7} yOffset={20}>
                <p className="font-display font-medium tracking-[-0.02em] text-xl md:text-2xl text-foreground">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
