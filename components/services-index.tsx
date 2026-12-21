import { TranslationDict } from "@/lib/i18n"

interface ServicesIndexProps {
  headerT: TranslationDict["landing"]["servicesHeader"]
  services: TranslationDict["landing"]["services"]
}

export function ServicesIndex({ headerT, services }: ServicesIndexProps) {
  return (
    <section id="servicios" className="w-full bg-background text-foreground py-20 md:py-28 border-t border-border">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 md:mb-16 space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {headerT.eyebrow}
          </p>
          <h2 className="font-[family-name:var(--font-display)] font-medium tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl leading-[1.05]">
            {headerT.headline}
          </h2>
        </div>

        <div className="border-t border-border">
          {services.map((service) => (
            <div
              key={service.num}
              className="group border-b border-border py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-8 flex items-start gap-2">
                <h3 className="font-[family-name:var(--font-display)] font-medium tracking-[-0.03em] text-4xl sm:text-6xl md:text-7xl leading-[0.95] text-foreground md:group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground mt-1">
                  ({service.num})
                </span>
              </div>

              <div className="md:col-span-4 md:pt-1">
                <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
