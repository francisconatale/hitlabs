import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"

interface StudioIntroProps {
  introT: TranslationDict["landing"]["intro"]
  ctaLabel: string
  projects: TranslationDict["landing"]["projects"]
}

export function StudioIntro({ introT, ctaLabel, projects }: StudioIntroProps) {
  return (
    <section
      aria-labelledby="studio-intro-title"
      className="relative w-full bg-background text-foreground py-20 md:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn duration={0.7} yOffset={24}>
          <h2
            id="studio-intro-title"
            className="max-w-6xl font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance"
          >
            {introT.statementStart}
            <span className="text-primary">{introT.statementHighlight}</span>
            {introT.statementEnd}
          </h2>
          <a
            href="#home-contact"
            className="group btn-primary-pill mt-8 md:mt-10 text-xs sm:text-sm"
          >
            {ctaLabel}
            <ArrowRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5" />
          </a>
        </FadeIn>

        <div id="servicios" className="scroll-mt-24">
          <FadeIn delay={0.15} duration={0.7} yOffset={24} className="mt-16 md:mt-24">
            <div id="proyectos" className="scroll-mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {projects.map((project) => (
                <article key={project.name}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted">
                    <Image
                      src={project.image}
                      alt={`${project.name}: ${project.description}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-left-top"
                    />
                  </div>
                  <h3 className="mt-4 font-display font-medium tracking-[-0.02em] text-xl md:text-2xl text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
