import { Navbar } from "@/components/navbar"
import { CaseStudyData } from "@/components/editorial-case-study"
import CaseUseProject from "@/components/case-use-project"
import { SiteFooter } from "@/components/site-footer"
import { getServerLocale } from "@/lib/i18n-server"
import { getTranslation } from "@/lib/i18n"
import { notFound } from "next/navigation"

// Products & case studies data
const productsData: Record<string, CaseStudyData> = {
  "kioskito": {
    title: "Kioskito",
    features: [
      {
        title: "Punto de venta",
        description: "Interfaz diseñada para cobrar rápido y reducir errores en caja."
      },
      {
        title: "Control de stock en tiempo real",
        description: "Infraestructura para manejar cientos de transacciones y stock actualizado."
      },
      {
        title: "Módulo de delivery",
        description: "Gestión de pedidos a domicilio sin comisiones de terceros."
      }
    ],
    location: "Córdoba, Argentina",
    descriptionParagraphs: [
      "Kioskito es un sistema de Punto de Venta y gestión administrativa diseñado para comercios que necesitan ordenar sus ventas, stock y caja diaria.",
      "Centraliza cobros, control de inventario y pedidos de delivery en una interfaz clara, pensada para operar rápido sin depender de planillas ni licencias externas."
    ],
    logoUrl: "https://kioskito-web.vercel.app/kioskito-original.png",
    screenshotUrl: "/kioskito-landing/landing_1.png",
    screenshots: [
      "/kioskito-landing/landing_1.png",
      "/kioskito-landing/landing_2.png",
      "/kioskito-landing/landing_3.png",
      "/kioskito-landing/landing_4.png",
      "/kioskito-landing/landing_5.png"
    ],
    websiteUrl: "https://kioskito-web.vercel.app"
  },
  "agropilot": {
    title: "Agropilot",
    features: [
      {
        title: "Arquitectura orientada a consulta",
        description: "Estructura pensada para guiar al productor agrícola desde el problema hasta el contacto directo."
      },
      {
        title: "Identidad visual y UI",
        description: "Interfaz clara que comunica la precisión técnica del producto."
      },
      {
        title: "Carga liviana para zonas rurales",
        description: "Optimizada para navegar desde el celular incluso con conectividad limitada."
      }
    ],
    location: "Argentina",
    descriptionParagraphs: [
      "Para el lanzamiento de Agropilot desarrollamos una web enfocada en explicar de forma directa un producto de agricultura de precisión.",
      "El sitio ordena la información técnica para responder dudas frecuentes del productor y facilitar el contacto comercial desde dispositivos móviles en el campo."
    ],
    logoUrl: "https://agropilot.vercel.app/logo.svg",
    screenshotUrl: "/agropilot-landing/agropilot-landing-1.png",
    screenshots: [
      "/agropilot-landing/agropilot-landing-1.png",
      "/agropilot-landing/agropilot-landing-2.png",
      "/agropilot-landing/agropilot-landing-3.png"
    ],
    websiteUrl: "https://agropilot.vercel.app"
  },
  "federicokaenel": {
    title: "Federico Kaenel",
    features: [
      {
        title: "Sitio web corporativo",
        description: "Interfaz limpia y directa para presentar servicios de ingeniería."
      },
      {
        title: "SEO técnico y semántico",
        description: "Estructura con Schema.org y buenas prácticas de indexación para visibilidad orgánica."
      },
      {
        title: "Copywriting B2B",
        description: "Mensajes claros diseñados para el sector de ingeniería industrial."
      },
      {
        title: "Branding y UI",
        description: "Identidad visual sobria acorde a servicios de estructuras metálicas."
      }
    ],
    location: "Argentina",
    descriptionParagraphs: [
      "Sitio web diseñado para una firma de ingeniería y estructuras metálicas que necesitaba un canal de contacto profesional.",
      "Con un diseño sobrio, textos directos y estructura optimizada para buscadores, la web presenta los servicios técnicos de manera clara para clientes industriales."
    ],
    logoUrl: "https://federicokaenel.vercel.app/icon0.svg",
    screenshotUrl: "/federico-landing/federicokanael_1.png",
    screenshots: [
      "/federico-landing/federicokanael_1.png",
      "/federico-landing/federicokanael_2.png",
      "/federico-landing/federicokanael_3.png"
    ],
    websiteUrl: "https://federicokaenel.vercel.app"
  },
  "bienhecho": {
    title: "Bien Hecho",
    features: [
      {
        title: "Diseño mobile-first",
        description: "Flujos pensados para armar presupuestos en la calle desde el celular."
      },
      {
        title: "Generación de PDF",
        description: "Plantillas por oficio con cálculo automático y descarga inmediata."
      },
      {
        title: "Envío por WhatsApp",
        description: "Compartí el presupuesto con el cliente en un toque."
      },
      {
        title: "Identidad de marca",
        description: "Presentación prolija para trabajadores independientes."
      }
    ],
    location: "Argentina",
    descriptionParagraphs: [
      "Bien Hecho es una aplicación web para que trabajadores de oficios armen y envíen presupuestos desde el celular.",
      "Reemplaza los mensajes sueltos y planillas por cotizaciones en PDF listas para compartir por WhatsApp, ayudando a presentar cada trabajo de forma ordenada."
    ],
    logoUrl: "https://bienhecho.vercel.app/icon.svg",
    screenshotUrl: "/bienhecho-landing/bienhecho_1.png",
    screenshots: [
      "/bienhecho-landing/bienhecho_1.png",
      "/bienhecho-landing/bienhecho_2.png",
      "/bienhecho-landing/bienhecho_3.png",
      "/bienhecho-landing/bienhecho_4.png",
      "/bienhecho-landing/bienhecho_5.png"
    ],
    websiteUrl: "https://bienhecho.vercel.app"
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const locale = await getServerLocale()
    const t = getTranslation(locale)
    
    const resolvedParams = await params
    const data = productsData[resolvedParams.id]
    
    if (!data) {
      notFound()
    }

    return (
        <main className="min-h-screen bg-background relative overflow-hidden">
            <div
              className="fixed inset-0 pointer-events-none opacity-30 z-40"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }}
            />
            <Navbar navT={t.navbar} commonT={t.common} currentLocale={locale} />
            <CaseUseProject data={data} t={t.caseUseProject} />
        </main>
    )
}
