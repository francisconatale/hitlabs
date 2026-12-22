import { TranslationDict } from "@/lib/i18n"

interface ProcessSectionProps {
  featuresT: TranslationDict["features"]
}

export function ProcessSection({ featuresT }: ProcessSectionProps) {
  const steps = [
    featuresT.items.fast,
    featuresT.items.security,
    featuresT.items.global,
    featuresT.items.analytics,
  ]

  return (
    <section
      id="como-trabajamos"
      aria-labelledby="process-title"
      className="relative w-full scroll-mt-24 bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2
            id="process-title"
            className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
          >
            {featuresT.headline}
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="py-6 border-t border-border last:border-b grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-medium tracking-[-0.01em] text-primary tabular-nums"
                >
                  0{index + 1}
                </span>
                <h3 className="font-display font-medium tracking-[-0.02em] text-xl md:text-2xl text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="sm:col-span-7 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
