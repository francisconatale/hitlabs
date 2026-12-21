import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface EditorialManifestoProps {
  manifestoT: TranslationDict["landing"]["manifesto"]
}

export function EditorialManifesto({ manifestoT }: EditorialManifestoProps) {
  return (
    <section className="relative w-full bg-background text-foreground py-20 md:py-28 border-t border-border">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        {/* Eyebrow + centered thesis */}
        <FadeIn duration={0.7} yOffset={24}>
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {manifestoT.eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-display)] font-medium tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-[1.05]">
              {manifestoT.centerTitle}
            </h2>
          </div>
        </FadeIn>

        {/* Left-aligned narrative with Rojo sangre highlight + right-aligned 3-step process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <FadeIn delay={0.1} duration={0.7} yOffset={24} className="lg:col-span-7">
            <div className="space-y-6 text-lg sm:text-xl md:text-2xl leading-[1.38] tracking-[-0.015em] text-foreground/90">
              <p>
                {manifestoT.paraStart}
                <mark className="bg-primary text-primary-foreground px-1.5 py-0.5 rounded-[2px] box-decoration-clone">
                  {manifestoT.paraHighlight}
                </mark>
                {manifestoT.paraEnd}
              </p>
              <p className="text-muted-foreground">{manifestoT.paraSecond}</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} duration={0.7} yOffset={24} className="lg:col-span-5">
            <div className="surface-card p-6 sm:p-8 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                {manifestoT.sideTitle}
              </p>
              <div className="divide-y divide-border">
                {manifestoT.pillars.map((pillar) => (
                  <div key={pillar.num} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-start">
                    <span className="font-mono text-xs text-primary pt-0.5">{pillar.num}</span>
                    <div className="space-y-1">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
