import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { EditorialManifesto } from "@/components/editorial-manifesto"
import { ServicesIndex } from "@/components/services-index"
import { HomeContactSection } from "@/components/home-contact-section"
import { SpiralLoader } from "@/components/spiral-loader"
import { getServerLocale } from "@/lib/i18n-server"
import { getTranslation } from "@/lib/i18n"

export default async function HomePage() {
  const locale = await getServerLocale()
  const t = getTranslation(locale)

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <SpiralLoader />

      <Navbar navT={t.navbar} commonT={t.common} currentLocale={locale} />
      <Hero heroT={t.landing.hero} />
      <EditorialManifesto manifestoT={t.landing.manifesto} />
      <ServicesIndex headerT={t.landing.servicesHeader} services={t.landing.services} />
      <HomeContactSection contactT={t.landing.contact} />
    </main>
  )
}
