import { Navbar } from "@/components/navbar"
import { ProcessSection } from "@/components/process-section"
import { CtaBanner } from "@/components/cta-banner"
import { SiteFooter } from "@/components/site-footer"
import { ScrollTopButton } from "@/components/scroll-top-button"
import { MotionProvider } from "@/components/motion-wrapper"
import { getServerLocale } from "@/lib/i18n-server"
import { getTranslation } from "@/lib/i18n"

export default async function ComoTrabajamosPage() {
  const locale = await getServerLocale()
  const t = getTranslation(locale)

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-clip pt-20">
      <MotionProvider>
        <Navbar navT={t.navbar} commonT={t.common} currentLocale={locale} />
        <ProcessSection featuresT={t.features} />
        <CtaBanner ctaT={t.landing.ctaBanner} />
        <SiteFooter footerT={t.landing.footer} />
        <ScrollTopButton />
      </MotionProvider>
    </main>
  )
}
