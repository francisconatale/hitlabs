"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ProjectDeviceMockup } from "@/components/project-device-mockup"

interface LabScreen {
  label: string
  caption: string
  src: string
}

interface LabProject {
  id: string
  index: string
  name: string
  serifHook: string
  category: string
  year: string
  summary: string
  problem: string
  solution: string
  deliverables: string[]
  screens: LabScreen[]
  mobileSrc?: string
  desktopSrc?: string
  tone: "paper" | "warm" | "carbon"
}

const LAB_PROJECTS: LabProject[] = [
  {
    id: "kioskito",
    index: "01",
    name: "Kioskito",
    serifHook: "vender rápido, sin comisiones",
    category: "Punto de venta · Delivery",
    year: "2026",
    summary: "Sistema de ventas, stock, caja diaria y delivery propio para kioscos y comercios.",
    problem: "Planillas lentas para cerrar caja, precios desactualizados y apps externas comiéndose el margen.",
    solution: "Caja rápida con atajos de teclado, actualización masiva por margen y canal de pedidos propio al 0%.",
    deliverables: ["POS en tiempo real", "Caja por turno", "Márgenes masivos", "Delivery propio"],
    desktopSrc: "/kioskito-desktop.png",
    tone: "carbon",
    screens: [
      {
        label: "Panel",
        caption: "Resumen diario de stock, facturación y alertas de reposición.",
        src: "/kioskito-landing/landing_1.png",
      },
      {
        label: "Nueva venta",
        caption: "Búsqueda rápida, múltiples medios de pago y cobro con F9.",
        src: "/kioskito-landing/landing_2.png",
      },
      {
        label: "Caja diaria",
        caption: "Apertura, movimientos en vivo y balance estimado por turno.",
        src: "/kioskito-landing/landing_3.png",
      },
      {
        label: "Operaciones",
        caption: "Cálculo automático de precios y márgenes por categoría.",
        src: "/kioskito-landing/landing_4.png",
      },
      {
        label: "Reportes",
        caption: "Ganancia bruta, ROI y valor real del stock invertido.",
        src: "/kioskito-landing/landing_5.png",
      },
    ],
  },
  {
    id: "bienhecho",
    index: "02",
    name: "Bien Hecho",
    serifHook: "cotizar en minutos desde la calle",
    category: "Gestión · Presupuestos PDF",
    year: "2026",
    summary: "Presupuestos en PDF personalizables y seguimiento de clientes, trabajos y cobros.",
    problem: "Cotizaciones armadas a mano, señas perdidas en chats y cero visibilidad de cuánto falta cobrar.",
    solution: "Flujo directo desde el pedido hasta el PDF firmado, con cuenta corriente clara por cada cliente.",
    deliverables: ["PDF personalizable", "Cuenta corriente", "Agenda de trabajos", "Portal web"],
    mobileSrc: "/bienhecho-mobile.png",
    tone: "warm",
    screens: [
      {
        label: "Presentación",
        caption: "Propuesta directa para oficios y trabajadores independientes.",
        src: "/bienhecho-landing/bienhecho_1.png",
      },
      {
        label: "Dashboard",
        caption: "Presupuestos activos, saldo por facturar y próximas visitas.",
        src: "/bienhecho-landing/bienhecho_2.png",
      },
      {
        label: "Clientes",
        caption: "Historial de trabajos y deuda pendiente en una sola vista.",
        src: "/bienhecho-landing/bienhecho_3.png",
      },
      {
        label: "Trabajo",
        caption: "Checklist de tareas, materiales y avance porcentual.",
        src: "/bienhecho-landing/bienhecho_4.png",
      },
      {
        label: "PDF",
        caption: "Editor en vivo con marca propia listo para mandar por WhatsApp.",
        src: "/bienhecho-landing/bienhecho_5.png",
      },
    ],
  },
  {
    id: "zoka",
    index: "03",
    name: "Zoka",
    serifHook: "tienda a medida para vender sin fricción",
    category: "Tienda online · Impresión 3D",
    year: "2026",
    summary: "Tienda online de impresión 3D adaptada a su marca, pensada para conversión con catálogo por categorías y compra en pocos pasos.",
    problem: "Necesitaban vender piezas personalizadas y catálogo 3D con identidad propia, sin depender de plantillas genéricas ni flujos largos.",
    solution: "Ecommerce móvil con su marca al frente, navegación directa por categorías, carrito simple y foco en cerrar el pedido rápido.",
    deliverables: ["Identidad aplicada", "Catálogo por categorías", "Flujo de conversión", "Mobile-first"],
    mobileSrc: "/zoka-mobile.png",
    tone: "paper",
    screens: [
      {
        label: "Tienda móvil",
        caption: "Catálogo, destacados y carrito pensados para comprar en segundos desde el celular.",
        src: "/zoka-app.png",
      },
    ],
  },
  {
    id: "agropilot",
    index: "04",
    name: "AgroPilot",
    serifHook: "precisión RTK sin abonos mensuales",
    category: "Landing de producto · Agro",
    year: "2026",
    summary: "Sitio de venta y explicación técnica para piloto automático agrícola con base propia.",
    problem: "Explicar un equipo técnico caro y demostrar por qué no depende de alquileres mensuales de señal.",
    solution: "Narrativa directa al productor con cifras claras, fotografía real en cabina y consulta por WhatsApp.",
    deliverables: ["Dirección visual", "Arquitectura de venta", "Copy técnico", "Responsive"],
    tone: "carbon",
    screens: [
      {
        label: "Hero",
        caption: "Propuesta de valor y especificaciones técnicas de un vistazo.",
        src: "/agropilot-landing/agropilot-landing-1.png",
      },
      {
        label: "Beneficios",
        caption: "Precisión real y estación base propia sin depender de terceros.",
        src: "/agropilot-landing/agropilot-landing-2.png",
      },
    ],
  },
]

const TABS = [
  { id: "split", num: "01", label: "Split alternado", note: "Card izq/der + mockup al borde" },
  { id: "bleed", num: "02", label: "Bleed lateral", note: "Desktop grande cortado al borde" },
  { id: "popout", num: "03", label: "Pop-out elevado", note: "Sobresale arriba y al costado" },
  { id: "fullbottom", num: "04", label: "Ancho completo", note: "Copy arriba + desktop abajo" },
  { id: "layered", num: "05", label: "Doble plano", note: "Desktop + preview superpuesta" },
] as const

type TabId = (typeof TABS)[number]["id"]


/* -------------------------------------------------------------------------- */
/*  05 · Alternating Left/Right Split Cards with Mobile Phone Mockup          */
/* -------------------------------------------------------------------------- */
function SplitAlternatingVariant() {
  const featured = LAB_PROJECTS.slice(0, 3)

  return (
    <div className="flex flex-col gap-8 md:gap-10 pb-16">
      {featured.map((project, index) => {
        const isReversed = index % 2 === 1
        const screen = project.screens[0]
        const isDesktop = Boolean(project.desktopSrc)
        const imageSrc = project.desktopSrc ?? project.mobileSrc ?? screen.src

        return (
          <article
            key={project.id}
            className="rounded-3xl border border-border bg-card text-foreground overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Copy column — top-left aligned like reference */}
              <div
                className={`${
                  isDesktop ? "lg:col-span-5" : "lg:col-span-6"
                } p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                    {project.index} · {project.category}
                  </span>
                  <h2 className="mt-3 font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl md:text-4xl leading-[1.08]">
                    {project.name}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                    {project.summary}
                  </p>
                </div>

                <a
                  href="#home-contact"
                  className="group link-editorial-primary self-start gap-1.5 text-sm sm:text-base"
                >
                  Ver proyecto
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Device mockup column — cropped flush at bottom edge */}
              <ProjectDeviceMockup
                src={imageSrc}
                alt={`${project.name}: ${project.summary}`}
                device={isDesktop ? "desktop" : "mobile"}
                isReversed={isReversed}
              />
            </div>
          </article>
        )
      })}
    </div>
  )
}

function SplitCardCopy({
  project,
  className = "",
}: {
  project: LabProject
  className?: string
}) {
  return (
    <div className={`p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 ${className}`}>
      <div>
        <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
          {project.index} · {project.category}
        </span>
        <h2 className="mt-3 font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl md:text-4xl leading-[1.08]">
          {project.name}
        </h2>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
          {project.summary}
        </p>
      </div>

      <a
        href="#home-contact"
        className="group link-editorial-primary self-start gap-1.5 text-sm sm:text-base"
      >
        Ver proyecto
        <ArrowUpRight
          className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  06 · Oversized Bleed Desktop Mockup (cropped past right & bottom edge)     */
/* -------------------------------------------------------------------------- */
function SplitBleedVariant() {
  const featured = LAB_PROJECTS.slice(0, 3)

  return (
    <div className="flex flex-col gap-8 md:gap-10 pb-16">
      {featured.map((project, index) => {
        const isReversed = index % 2 === 1
        const isDesktop = Boolean(project.desktopSrc)
        const imageSrc = project.desktopSrc ?? project.mobileSrc ?? project.screens[0].src

        return (
          <article
            key={project.id}
            className="rounded-3xl border border-border bg-card text-foreground overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
              <SplitCardCopy
                project={project}
                className={`${isDesktop ? "lg:col-span-5" : "lg:col-span-6"} ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              />

              {isDesktop ? (
                <div
                  className={`lg:col-span-7 pt-2 lg:pt-8 pl-6 sm:pl-10 lg:pl-0 flex items-end ${
                    isReversed ? "lg:order-1 lg:-ml-16" : "lg:order-2 lg:-mr-20 xl:-mr-28"
                  }`}
                >
                  <div className="w-full rounded-tl-[1.5rem] rounded-tr-[1.5rem] lg:rounded-tr-none border-2 border-b-0 lg:border-r-0 border-border bg-background p-2.5 pb-0 lg:pr-0 shadow-lg">
                    <div className="rounded-tl-[1rem] rounded-tr-[1rem] lg:rounded-tr-none border border-b-0 lg:border-r-0 border-border bg-background overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={`${project.name}: ${project.summary}`}
                        width={1600}
                        height={900}
                        sizes="(max-width: 1024px) 100vw, 840px"
                        className="w-full h-auto object-cover object-left-top block"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <ProjectDeviceMockup
                  src={imageSrc}
                  alt={`${project.name}: ${project.summary}`}
                  device="mobile"
                  isReversed={isReversed}
                />
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  07 · Pop-out Desktop Mockup (breaks out above top & right card edges)      */
/* -------------------------------------------------------------------------- */
function SplitPopoutVariant() {
  const featured = LAB_PROJECTS.slice(0, 3)

  return (
    <div className="flex flex-col gap-12 md:gap-14 pb-16 pt-4">
      {featured.map((project, index) => {
        const isReversed = index % 2 === 1
        const isDesktop = Boolean(project.desktopSrc)
        const imageSrc = project.desktopSrc ?? project.mobileSrc ?? project.screens[0].src

        return (
          <article
            key={project.id}
            className={`rounded-3xl border border-border bg-card text-foreground ${
              isDesktop ? "overflow-visible" : "overflow-hidden"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-stretch">
              <SplitCardCopy
                project={project}
                className={`${isDesktop ? "lg:col-span-5" : "lg:col-span-6"} ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              />

              {isDesktop ? (
                <div
                  className={`lg:col-span-7 px-6 sm:px-10 lg:px-0 flex items-end ${
                    isReversed ? "lg:order-1 lg:-ml-6" : "lg:order-2 lg:-mr-6 xl:-mr-10"
                  }`}
                >
                  <div className="w-full lg:-mt-8 rounded-t-[1.5rem] border-2 border-b-0 border-border bg-background p-2.5 pb-0 shadow-xl">
                    <div className="rounded-t-[1rem] border border-b-0 border-border bg-background overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={`${project.name}: ${project.summary}`}
                        width={1600}
                        height={900}
                        sizes="(max-width: 1024px) 100vw, 780px"
                        className="w-full h-auto object-contain object-top block"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <ProjectDeviceMockup
                  src={imageSrc}
                  alt={`${project.name}: ${project.summary}`}
                  device="mobile"
                  isReversed={isReversed}
                />
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  08 · Top Editorial Copy + Full-Width Desktop Below                         */
/* -------------------------------------------------------------------------- */
function SplitFullBottomVariant() {
  const featured = LAB_PROJECTS.slice(0, 3)

  return (
    <div className="flex flex-col gap-8 md:gap-10 pb-16">
      {featured.map((project, index) => {
        const isReversed = index % 2 === 1
        const isDesktop = Boolean(project.desktopSrc)
        const imageSrc = project.desktopSrc ?? project.mobileSrc ?? project.screens[0].src

        if (!isDesktop) {
          return (
            <article
              key={project.id}
              className="rounded-3xl border border-border bg-card text-foreground overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                <SplitCardCopy
                  project={project}
                  className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                />
                <ProjectDeviceMockup
                  src={imageSrc}
                  alt={`${project.name}: ${project.summary}`}
                  device="mobile"
                  isReversed={isReversed}
                />
              </div>
            </article>
          )
        }

        return (
          <article
            key={project.id}
            className="rounded-3xl border border-border bg-card text-foreground overflow-hidden"
          >
            <div className="p-8 sm:p-10 lg:px-14 lg:pt-12 lg:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
                  {project.index} · {project.category}
                </span>
                <h2 className="mt-3 font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl md:text-4xl leading-[1.08]">
                  {project.name}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                  {project.summary}
                </p>
              </div>

              <a
                href="#home-contact"
                className="group link-editorial-primary self-start md:self-end shrink-0 gap-1.5 text-sm sm:text-base"
              >
                Ver proyecto
                <ArrowUpRight
                  className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="px-6 sm:px-10 lg:px-14">
              <div className="w-full rounded-t-[1.75rem] border-2 border-b-0 border-border bg-background p-2.5 sm:p-3 pb-0 shadow-lg">
                <div className="rounded-t-[1.2rem] border border-b-0 border-border bg-background overflow-hidden max-h-[420px] sm:max-h-[500px]">
                  <Image
                    src={imageSrc}
                    alt={`${project.name}: ${project.summary}`}
                    width={1600}
                    height={900}
                    sizes="(max-width: 1280px) 100vw, 1100px"
                    className="w-full h-auto object-contain object-top block"
                  />
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  09 · Layered Desktop + Secondary Overlapping Screen                        */
/* -------------------------------------------------------------------------- */
function SplitLayeredVariant() {
  const featured = LAB_PROJECTS.slice(0, 3)

  return (
    <div className="flex flex-col gap-10 md:gap-12 pb-16">
      {featured.map((project, index) => {
        const isReversed = index % 2 === 1
        const isDesktop = Boolean(project.desktopSrc)
        const imageSrc = project.desktopSrc ?? project.mobileSrc ?? project.screens[0].src
        const secondaryScreen = project.screens[1] ?? project.screens[0]

        return (
          <article
            key={project.id}
            className="rounded-3xl border border-border bg-card text-foreground overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-stretch">
              <SplitCardCopy
                project={project}
                className={`${isDesktop ? "lg:col-span-5" : "lg:col-span-6"} ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              />

              {isDesktop ? (
                <div
                  className={`lg:col-span-7 pt-4 lg:pt-10 pl-8 sm:pl-12 lg:pl-4 flex items-end relative ${
                    isReversed ? "lg:order-1 lg:-ml-10" : "lg:order-2 lg:-mr-12"
                  }`}
                >
                  {/* Main oversized desktop frame */}
                  <div className="w-full rounded-t-[1.5rem] border-2 border-b-0 border-border bg-background p-2.5 pb-0 shadow-md">
                    <div className="rounded-t-[1rem] border border-b-0 border-border bg-background overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={`${project.name}: ${project.summary}`}
                        width={1600}
                        height={900}
                        sizes="(max-width: 1024px) 100vw, 760px"
                        className="w-full h-auto object-cover object-top block"
                      />
                    </div>
                  </div>

                  {/* Secondary overlapping detail card */}
                  <div className="hidden sm:block absolute left-2 lg:-left-6 bottom-6 w-[210px] rounded-2xl border-2 border-border bg-background p-1.5 shadow-xl">
                    <div className="rounded-xl border border-border bg-background overflow-hidden">
                      <Image
                        src={secondaryScreen.src}
                        alt={`${project.name}: ${secondaryScreen.label}`}
                        width={600}
                        height={380}
                        sizes="210px"
                        className="w-full h-auto object-cover object-top block"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <ProjectDeviceMockup
                  src={imageSrc}
                  alt={`${project.name}: ${project.summary}`}
                  device="mobile"
                  isReversed={isReversed}
                />
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Lab Switcher Shell                                                        */
/* -------------------------------------------------------------------------- */
export function DesignLabShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("split")

  return (
    <div className="w-full bg-background text-foreground py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <header className="pb-8 border-b border-border flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-5xl leading-[1.02]">
              Design Lab{" "}
              <span className="font-serif italic font-normal text-primary">
                proyectos
              </span>
            </h1>
            <p className="text-sm text-muted-foreground max-w-md">
              Cinco variantes con mockup de dispositivo para mostrar software en producción.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {TABS.map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left rounded-xl border px-4 py-3 transition-colors cursor-pointer focus-ring tap-press ${
                    active
                      ? "bg-card text-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-foreground/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className={active ? "text-primary font-medium" : "text-muted-foreground"}>
                      {tab.num}
                    </span>
                    <span className="text-muted-foreground">
                      {tab.note}
                    </span>
                  </div>
                  <span className="mt-1 block font-display font-medium text-base tracking-[-0.015em]">
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>
        </header>

        <div className="pt-10 md:pt-14">
          {activeTab === "split" && <SplitAlternatingVariant />}
          {activeTab === "bleed" && <SplitBleedVariant />}
          {activeTab === "popout" && <SplitPopoutVariant />}
          {activeTab === "fullbottom" && <SplitFullBottomVariant />}
          {activeTab === "layered" && <SplitLayeredVariant />}
        </div>
      </div>
    </div>
  )
}
