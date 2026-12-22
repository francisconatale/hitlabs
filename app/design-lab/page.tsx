import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { DesignLabShowcase } from "@/components/design-lab-showcase"
import { SiteFooter } from "@/components/site-footer"
import { MotionProvider } from "@/components/motion-wrapper"
import { getServerLocale } from "@/lib/i18n-server"
import { getTranslation } from "@/lib/i18n"

export default async function DesignLabPage() {
  const locale = await getServerLocale()
  const t = getTranslation(locale)

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-clip pt-20">
      <MotionProvider>
        <Navbar navT={t.navbar} commonT={t.common} currentLocale={locale} />
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-8 flex items-center gap-2">
          <Link
            href="/design-lab"
            data-active="true"
            aria-current="page"
            className="chip-editorial"
          >
            Proyectos
          </Link>
          <Link href="/design-lab/faq" className="chip-editorial">
            FAQ
          </Link>
        </div>
        <DesignLabShowcase />
        <SiteFooter footerT={t.landing.footer} />
      </MotionProvider>
    </main>
  )
}
