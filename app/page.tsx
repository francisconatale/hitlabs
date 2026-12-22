import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { StudioIntro } from "@/components/studio-intro"
import { ProcessSection } from "@/components/process-section"
import { FaqSection } from "@/components/faq-section"
import { CtaBanner } from "@/components/cta-banner"
import { SiteFooter } from "@/components/site-footer"
import { ScrollTopButton } from "@/components/scroll-top-button"
import { MotionProvider } from "@/components/motion-wrapper"
import { getServerLocale } from "@/lib/i18n-server"
import { getTranslation } from "@/lib/i18n"

export default async function HomePage() {
  const locale = await getServerLocale()
  const t = getTranslation(locale)

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <MotionProvider>
        <Navbar navT={t.navbar} commonT={t.common} currentLocale={locale} />
        <Hero heroT={t.landing.hero} />
        <StudioIntro
          introT={t.landing.intro}
          ctaLabel={t.landing.hero.ctaPrimary}
          projects={t.landing.projects}
          projectsSectionT={t.landing.projectsSection}
        />
        <ProcessSection featuresT={t.features} />
        <CtaBanner ctaT={t.landing.ctaBanner} />
        <FaqSection faqT={t.landing.faq} />
        <SiteFooter footerT={t.landing.footer} />
        <ScrollTopButton />
      </MotionProvider>
    </main>
  )
}
