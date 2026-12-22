"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

interface FaqEntry {
  question: string
  answer: string
}

const CORE_FAQS: FaqEntry[] = [
  {
    question: "¿Cuánto cuesta un proyecto?",
    answer:
      "Depende de lo que necesites, pero siempre trabajamos con presupuesto cerrado y alcance claro antes de arrancar. Nos contás el problema y te decimos cuánto sale y en cuánto tiempo.",
  },
  {
    question: "¿Tengo que pagar licencias mensuales o comisiones?",
    answer:
      "No. El software es para tu operación: sin licencias externas forzadas y con 0% de comisión por pedido en tu canal propio de delivery.",
  },
  {
    question: "¿Cuánto tarda la primera versión?",
    answer:
      "Armamos una primera versión en menos de 30 días — días o pocas semanas según el tamaño del proyecto — y la ajustamos con tu feedback hasta que te sirva de verdad.",
  },
  {
    question: "¿Trabajan con emprendimientos que recién arrancan?",
    answer:
      "Sí. Adaptamos la solución y el presupuesto al momento de tu negocio, desde una tienda online o un portfolio hasta un punto de venta completo.",
  },
  {
    question: "¿Cómo conectan la IA a mis herramientas?",
    answer:
      "Integramos automatizaciones e IA con lo que ya usás (planillas, mensajes, facturación, stock) para no cargar datos dos veces ni depender de procesos manuales.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "Te dejamos el sistema funcionando, te mostramos cómo usarlo y seguimos disponibles para soporte y mejoras cuando tu negocio crezca.",
  },
]

const AUDIENCE_FAQS: {
  id: string
  label: string
  intro: string
  items: FaqEntry[]
}[] = [
  {
    id: "comercio",
    label: "Comercio / Pyme",
    intro: "Stock, ventas, caja y delivery bajo control sin pagar por funciones que no usás.",
    items: [
      {
        question: "¿Tengo que pagar comisiones por pedido en delivery?",
        answer:
          "No. Tu canal de pedidos es propio y tiene 0% de comisión por venta, como en Kioskito.",
      },
      {
        question: "¿Viene con licencias mensuales obligatorias?",
        answer:
          "No. Construimos un sistema ajustado a tu operación real para que no sumes gastos fijos innecesarios todos los meses.",
      },
      {
        question: "¿Sirve si hoy llevo todo en cuaderno o planillas?",
        answer:
          "Sí. Relevamos cómo trabajás hoy, armamos algo simple de usar desde el primer día y te acompañamos en la puesta en marcha.",
      },
    ],
  },
  {
    id: "emprendimiento",
    label: "Arranco de cero",
    intro: "Tu primera tienda, portfolio o punto de venta con alcance cerrado y entrega rápida.",
    items: [
      {
        question: "¿Cuánto sale arrancar?",
        answer:
          "Definimos el alcance según la etapa de tu proyecto y te pasamos un presupuesto cerrado antes de escribir una línea de código.",
      },
      {
        question: "¿En cuánto tiempo lo puedo mostrar o vender?",
        answer:
          "La primera versión sale en días o pocas semanas (siempre menos de 30 días), lista para validar con clientes reales.",
      },
      {
        question: "¿Puedo sumar funciones más adelante?",
        answer:
          "Sí. Arrancamos por lo esencial para que salgas rápido y el sistema queda preparado para crecer cuando el negocio lo pida.",
      },
    ],
  },
  {
    id: "equipo",
    label: "Equipo con un problema",
    intro: "Software a medida, plataformas web y automatización conectada a tus herramientas.",
    items: [
      {
        question: "¿Cómo integran IA o automatizaciones?",
        answer:
          "Conectamos tu operación actual — planillas, mensajes, facturación o stock — para eliminar carga manual y errores repetidos.",
      },
      {
        question: "¿Cómo evitamos sorpresas en plazos y presupuesto?",
        answer:
          "Cerramos alcance y presupuesto antes de empezar. Avanzamos con entregas claras y te mostramos el software funcionando.",
      },
      {
        question: "¿Qué pasa si el equipo necesita cambios después?",
        answer:
          "Dejamos todo funcionando y documentado, y seguimos disponibles para soporte, nuevas integraciones y mejoras.",
      },
    ],
  },
]

const TABS = [
  { id: "index", num: "01", label: "Índice editorial", note: "1.ª abierta + serif" },
  { id: "open", num: "02", label: "Abierto sticky", note: "Cero clics, todo visible" },
  { id: "audience", num: "03", label: "Por audiencia", note: "Chips según perfil" },
  { id: "spread", num: "04", label: "Pliego de revista", note: "2 columnas abiertas" },
] as const

type TabId = (typeof TABS)[number]["id"]

const WHATSAPP_URL = "https://wa.me/5493468535148"

/* -------------------------------------------------------------------------- */
/*  01 · Swiss Editorial Index Accordion (first item open, typographic +/-)   */
/* -------------------------------------------------------------------------- */
function EditorialIndexVariant() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="faq-v1-title"
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-6"
    >
      <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
        <p className="eyebrow">Preguntas frecuentes</p>
        <h2
          id="faq-v1-title"
          className="mt-3 font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.03] text-balance"
        >
          Dudas{" "}
          <span className="font-serif italic font-normal text-primary">
            concretas
          </span>{" "}
          antes de arrancar.
        </h2>
        <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs">
          Respuestas cortas y directas, sin letra chica ni vueltas.
        </p>
      </div>

      <div className="lg:col-span-8 border-t border-border">
        {CORE_FAQS.map((item, index) => {
          const isOpen = openIndex === index
          const num = String(index + 1).padStart(2, "0")
          return (
            <div key={item.question} className="border-b border-border">
              <h3>
                <button
                  type="button"
                  id={`lab-faq-v1-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`lab-faq-v1-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full cursor-pointer items-baseline justify-between gap-4 sm:gap-6 py-5 md:py-6 text-left focus-ring rounded-sm min-h-[44px]"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-display text-xs sm:text-sm font-medium tabular-nums text-muted-foreground shrink-0">
                      {num}
                    </span>
                    <span className="font-display font-medium tracking-[-0.02em] text-lg sm:text-xl md:text-2xl text-foreground transition-colors md:group-hover:text-primary">
                      {item.question}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-serif text-2xl leading-none shrink-0 transition-colors ${
                      isOpen ? "text-primary" : "text-muted-foreground md:group-hover:text-foreground"
                    }`}
                  >
                    {isOpen ? "—" : "+"}
                  </span>
                </button>
              </h3>
              <motion.div
                id={`lab-faq-v1-panel-${index}`}
                role="region"
                aria-labelledby={`lab-faq-v1-trigger-${index}`}
                aria-hidden={!isOpen}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-6 pl-8 sm:pl-11 pr-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  02 · Always-Open Sticky Split (zero clicks, scannable on mobile)          */
/* -------------------------------------------------------------------------- */
function OpenStickyVariant() {
  return (
    <section
      aria-labelledby="faq-v2-title"
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-6 items-start"
    >
      <div className="lg:col-span-4 lg:sticky lg:top-28">
        <h2
          id="faq-v2-title"
          className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.03] text-balance"
        >
          Todo sobre la mesa.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs">
          Sin desplegables ni cosas escondidas. Si te queda otra pregunta, escribinos directo.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group link-editorial mt-5 gap-1.5 text-sm sm:text-base"
        >
          Hablar por WhatsApp
          <ArrowUpRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>

      <div className="lg:col-span-8">
        {CORE_FAQS.map((item, index) => (
          <article
            key={item.question}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-7 border-t border-border last:border-b items-baseline"
          >
            <span className="sm:col-span-1 font-display text-xs font-medium tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="sm:col-span-5 font-display font-medium tracking-[-0.02em] text-lg sm:text-xl leading-snug text-foreground">
              {item.question}
            </h3>
            <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  03 · Audience-Branched FAQ (using existing chip-editorial primitive)      */
/* -------------------------------------------------------------------------- */
function AudienceBranchVariant() {
  const [selectedId, setSelectedId] = useState(AUDIENCE_FAQS[0].id)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()
  const activeGroup = AUDIENCE_FAQS.find((g) => g.id === selectedId) ?? AUDIENCE_FAQS[0]

  const handleSelectAudience = (id: string) => {
    setSelectedId(id)
    setOpenIndex(0)
  }

  return (
    <section aria-labelledby="faq-v3-title" className="py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <p className="eyebrow">Según tu caso</p>
          <h2
            id="faq-v3-title"
            className="mt-3 font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.03] text-balance"
          >
            Preguntas frecuentes
          </h2>

          <div
            role="tablist"
            aria-label="Elegí tu perfil"
            className="mt-7 flex flex-wrap gap-2"
          >
            {AUDIENCE_FAQS.map((group) => {
              const isActive = group.id === selectedId
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive ? "true" : "false"}
                  onClick={() => handleSelectAudience(group.id)}
                  className="chip-editorial cursor-pointer"
                >
                  {group.label}
                </button>
              )
            })}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground max-w-xs">
            {activeGroup.intro}
          </p>
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              role="tabpanel"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="border-t border-border"
            >
              {activeGroup.items.map((item, index) => {
                const isOpen = openIndex === index
                return (
                  <div key={item.question} className="border-b border-border">
                    <h3>
                      <button
                        type="button"
                        id={`lab-faq-v3-trigger-${activeGroup.id}-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`lab-faq-v3-panel-${activeGroup.id}-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex w-full cursor-pointer items-baseline justify-between gap-6 py-5 md:py-6 text-left focus-ring rounded-sm min-h-[44px]"
                      >
                        <span className="font-display font-medium tracking-[-0.02em] text-lg sm:text-xl md:text-2xl text-foreground transition-colors md:group-hover:text-primary">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`font-serif text-2xl leading-none shrink-0 ${
                            isOpen ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {isOpen ? "—" : "+"}
                        </span>
                      </button>
                    </h3>
                    <motion.div
                      id={`lab-faq-v3-panel-${activeGroup.id}-${index}`}
                      role="region"
                      aria-labelledby={`lab-faq-v3-trigger-${activeGroup.id}-${index}`}
                      aria-hidden={!isOpen}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pr-8 text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </motion.div>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  04 · Magazine Two-Column Open Spread (calm print rhythm before CTA)       */
/* -------------------------------------------------------------------------- */
function MagazineSpreadVariant() {
  return (
    <section aria-labelledby="faq-v4-title" className="py-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 md:pb-12">
        <h2
          id="faq-v4-title"
          className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-4xl md:text-5xl leading-[1.03] text-balance"
        >
          Preguntas frecuentes
        </h2>
        <p className="font-serif italic text-xl sm:text-2xl text-muted-foreground">
          Lo esencial, sin relleno.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
        {CORE_FAQS.map((item, index) => (
          <article
            key={item.question}
            className="border-t border-border py-7 md:py-8 flex flex-col gap-3"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif italic text-xl text-primary tabular-nums">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <h3 className="font-display font-medium tracking-[-0.02em] text-xl sm:text-2xl leading-snug text-foreground">
                {item.question}
              </h3>
            </div>
            <p className="pl-8 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-prose">
              {item.answer}
            </p>
          </article>
        ))}

        <div className="md:col-span-2 border-t border-border pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm sm:text-base text-muted-foreground">
            ¿Te quedó otra duda sobre tu operación o tu presupuesto?
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group link-editorial gap-1.5 text-sm sm:text-base self-start sm:self-auto"
          >
            Contanos tu problema
            <ArrowUpRight className="w-4 h-4 transition-transform md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  FAQ Lab Switcher Shell                                                    */
/* -------------------------------------------------------------------------- */
export function FaqLabShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("index")

  return (
    <div className="w-full bg-background text-foreground py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <header className="pb-8 border-b border-border flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="font-display font-medium tracking-[-0.035em] text-3xl sm:text-5xl leading-[1.02]">
              Design Lab{" "}
              <span className="font-serif italic font-normal text-primary">
                FAQ
              </span>
            </h1>
            <p className="text-sm text-muted-foreground max-w-md">
              Cuatro variantes pensadas para la regla 80/20 de Sangre Pura: Hueso, Carbón, Cemento, Rojo puntual y cero cards de relleno.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Variantes de FAQ"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left rounded-xl border px-4 py-3 transition-colors cursor-pointer focus-ring tap-press min-h-[44px] ${
                    active
                      ? "bg-card text-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-foreground/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs tabular-nums gap-2">
                    <span className={active ? "text-primary font-medium" : "text-muted-foreground"}>
                      {tab.num}
                    </span>
                    <span className="text-muted-foreground truncate">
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

        <div className="pt-10 md:pt-14 pb-16">
          {activeTab === "index" && <EditorialIndexVariant />}
          {activeTab === "open" && <OpenStickyVariant />}
          {activeTab === "audience" && <AudienceBranchVariant />}
          {activeTab === "spread" && <MagazineSpreadVariant />}
        </div>
      </div>
    </div>
  )
}
