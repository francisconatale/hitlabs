import { ArrowRight, ArrowUpRight } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"
import { FadeIn } from "@/components/motion-wrapper"
import { ProjectDeviceMockup } from "@/components/project-device-mockup"

interface StudioIntroProps {
  introT: TranslationDict["landing"]["intro"]
  ctaLabel: string
  projects: TranslationDict["landing"]["projects"]
  projectsSectionT: TranslationDict["landing"]["projectsSection"]
}

export function StudioIntro({ introT, ctaLabel, projects, projectsSectionT }: StudioIntroProps) {
  return (
    <section
      aria-labelledby="studio-intro-title"
      className="relative w-full bg-background text-foreground pt-10 pb-16 sm:pt-14 sm:pb-20 md:py-24"
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeIn duration={0.7} yOffset={24}>
          <h2
            id="studio-intro-title"
            className="scroll-mt-24 max-w-7xl font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance"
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

        <div id="proyectos" className="scroll-mt-24 mt-24 sm:mt-28 md:mt-36">
          <FadeIn
            duration={0.7}
            yOffset={24}
            className="md:flex md:flex-col md:items-end md:text-right"
          >
            <p className="eyebrow">{projectsSectionT.eyebrow}</p>
            <h2 className="mt-3 max-w-3xl font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-balance">
              {projectsSectionT.headline}
            </h2>
          </FadeIn>

          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => {
              const isDesktop = project.device === "desktop"
              const isReversed = !isDesktop && index % 2 === 1
              return (
                <FadeIn
                  key={project.name}
                  delay={index * 0.08}
                  duration={0.65}
                  yOffset={20}
                  className={isDesktop ? "lg:col-span-2" : "h-full"}
                >
                  <article className="h-full rounded-3xl border border-border bg-card text-foreground overflow-hidden">
                    <div
                      className={`grid grid-cols-1 ${
                        isDesktop
                          ? "lg:grid-cols-12 gap-6 lg:gap-8"
                          : "sm:grid-cols-12 gap-4"
                      } items-stretch h-full`}
                    >
                      <div
                        className={`${
                          isDesktop
                            ? "lg:col-span-5 p-8 sm:p-10 lg:p-14 gap-8"
                            : `sm:col-span-6 p-7 sm:p-8 xl:p-10 gap-6 ${
                                isReversed ? "sm:order-2" : "sm:order-1"
                              }`
                        } flex flex-col justify-between`}
                      >
                        <div>
                          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3
                            className={`mt-3 font-display font-medium tracking-[-0.03em] leading-[1.08] text-foreground ${
                              isDesktop
                                ? "text-2xl sm:text-3xl md:text-4xl"
                                : "text-2xl sm:text-3xl"
                            }`}
                          >
                            {project.name}
                          </h3>
                          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                            {project.description}
                          </p>
                        </div>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} — ${projectsSectionT.visit}`}
                          className="group link-editorial self-start gap-1.5 text-sm sm:text-base"
                        >
                          {projectsSectionT.visit}
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 motion-safe:md:group-hover:-translate-y-0.5 motion-safe:md:group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <ProjectDeviceMockup
                        src={project.image}
                        alt={`${project.name}: ${project.description}`}
                        device={project.device}
                        isReversed={isReversed}
                        compact={!isDesktop}
                      />
                    </div>
                  </article>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
