import { ArrowRight } from "lucide-react"

export function CtaBanner() {
  return (
    <section aria-label="Contacto directo" className="w-full bg-background py-8 md:py-12">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="rounded-2xl bg-primary text-primary-foreground px-8 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <h2 className="max-w-2xl font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl md:text-4xl leading-[1.12] text-balance">
            Contanos qué necesitás resolver y te armamos una primera versión en días.
          </h2>
          <a
            href="#home-contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-7 min-h-[44px] text-sm font-medium shrink-0 self-start lg:self-center tap-press focus-ring hover:bg-card transition-colors"
          >
            Contanos tu problema
            <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
