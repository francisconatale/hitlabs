import { ArrowUpRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface CaseStudySectionProps {
  caseStudyT: TranslationDict["landing"]["caseStudy"]
}

export function CaseStudySection({ caseStudyT }: CaseStudySectionProps) {
  return (
    <section
      aria-labelledby="case-study-title"
      className="relative w-full bg-background text-foreground pb-20 md:pb-28"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn duration={0.7} yOffset={24}>
          <div className="border-t border-border pt-10 md:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="eyebrow">{caseStudyT.eyebrow}</p>
                <h2
                  id="case-study-title"
                  className="mt-3 font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance"
                >
                  {caseStudyT.headline}
                </h2>
                <a
                  href="https://kioskito.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group link-editorial-primary mt-6 text-sm sm:text-base gap-2"
                >
                  {caseStudyT.cta}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 motion-safe:md:group-hover:-translate-y-0.5 motion-safe:md:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="lg:col-span-7">
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-border sm:border-t-0">
                  {caseStudyT.previewMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border-b border-border py-5 sm:border-b-0 sm:border-l sm:border-border sm:px-6 sm:py-0 first:sm:pl-0 first:sm:border-l-0"
                    >
                      <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {metric.label}
                      </dt>
                      <dd className="mt-2 font-display font-medium tracking-[-0.02em] text-lg md:text-xl text-foreground leading-snug">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  <span className="text-foreground">{caseStudyT.resultLabel}:</span>{" "}
                  {caseStudyT.resultValue}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
