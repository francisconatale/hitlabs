"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowRight, CheckCircle2, Loader2, AlertCircle, Calendar } from "lucide-react"
import { TranslationDict } from "@/lib/i18n"

interface HomeContactSectionProps {
  contactT: TranslationDict["landing"]["contact"]
}

export function HomeContactSection({ contactT }: HomeContactSectionProps) {
  const [who, setWho] = useState<string>(contactT.whoOptions[0] ?? "")
  const [selectedFor, setSelectedFor] = useState<string[]>([contactT.forOptions[0] ?? ""])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [details, setDetails] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const toggleFor = (option: string) => {
    setSelectedFor((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")

    try {
      const payload = new FormData()
      payload.append("access_key", "51f4111a-641c-480e-a9bb-2cceeb7bb902")
      payload.append("name", name)
      payload.append("email", email)
      payload.append(
        "message",
        `Perfil: ${who}\nInterés: ${selectedFor.join(", ") || "N/A"}\nProyecto: ${details}`
      )

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      })
      const data = await response.json()

      if (data.success) {
        setStatus("success")
        setName("")
        setEmail("")
        setDetails("")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section
      id="home-contact"
      className="relative w-full overflow-hidden editorial-mesh-bottom pt-20 md:pt-28 pb-24 md:pb-32"
    >
      {/* Organic swirling mesh blobs (Pura Sangre palette) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute bottom-0 -left-16 w-[36rem] h-[26rem] rounded-full bg-foreground/22 blur-3xl rotate-12" />
        <div className="absolute top-1/3 right-0 w-[40rem] h-[28rem] rounded-full bg-primary/60 blur-3xl -rotate-12" />
        <div className="absolute bottom-10 left-1/3 w-[32rem] h-[24rem] rounded-full bg-secondary/50 blur-3xl rotate-6" />
      </div>

      <div className="absolute inset-0 editorial-grain opacity-50 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        {/* Big editorial heading */}
        <h2 className="font-[family-name:var(--font-display)] font-medium tracking-[-0.03em] text-4xl sm:text-6xl md:text-7xl leading-[0.98] text-foreground max-w-3xl mb-14 md:mb-20">
          {contactT.headline}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left CTA column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="https://wa.me/5493468535148"
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium md:hover:opacity-90 tap-press focus-ring transition-opacity"
            >
              <Calendar className="w-3.5 h-3.5" />
              {contactT.bookCall}
            </a>

            <div className="space-y-1">
              <p className="inline-flex items-center gap-2 text-sm text-foreground">
                {contactT.orWrite}
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
              </p>
              <p className="text-xs text-muted-foreground">{contactT.replyTime}</p>
            </div>
          </div>

          {/* Right conversational mad-libs form */}
          <div className="lg:col-span-8">
            {status === "success" ? (
              <div className="surface-card p-8 space-y-3">
                <div className="flex items-center gap-2.5 text-primary">
                  <CheckCircle2 className="w-5 h-5" />
                  <p className="font-[family-name:var(--font-display)] text-xl text-foreground">
                    {contactT.success}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="touch-target text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground md:hover:text-foreground underline tap-surface focus-ring"
                >
                  {contactT.orWrite}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Who's writing */}
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground">{contactT.whoLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {contactT.whoOptions.map((option) => {
                      const active = who === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setWho(option)}
                          className={`touch-target px-4 py-2 rounded-full text-xs border transition-colors tap-press focus-ring ${
                            active
                              ? "border-primary bg-primary/15 text-foreground"
                              : "border-border bg-background/40 text-muted-foreground md:hover:border-foreground/40 md:hover:text-foreground"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Conversational sentence inputs */}
                <div className="space-y-5 text-lg sm:text-xl leading-relaxed text-foreground/90">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-3">
                    <span>{contactT.introHello}</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contactT.namePlaceholder}
                      aria-label={contactT.namePlaceholder}
                      className="bg-transparent border-b border-border focus:border-primary outline-none px-1 py-0.5 w-44 sm:w-52 text-foreground placeholder:text-muted-foreground/70 transition-colors"
                    />
                    <span>{contactT.introReply}</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={contactT.emailPlaceholder}
                      aria-label={contactT.emailPlaceholder}
                      className="bg-transparent border-b border-border focus:border-primary outline-none px-1 py-0.5 w-48 sm:w-60 text-foreground placeholder:text-muted-foreground/70 transition-colors"
                    />
                    <span>.</span>
                  </div>

                  <div>
                    <input
                      type="text"
                      name="details"
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={contactT.projectPlaceholder}
                      aria-label={contactT.projectPlaceholder}
                      className="w-full bg-transparent border-b border-border focus:border-primary outline-none px-1 py-1.5 text-foreground placeholder:text-muted-foreground/70 transition-colors"
                    />
                  </div>
                </div>

                {/* What's it for */}
                <div className="space-y-3 pt-2 border-t border-border/70">
                  <p className="text-xs text-muted-foreground">{contactT.forLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {contactT.forOptions.map((option) => {
                      const active = selectedFor.includes(option)
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleFor(option)}
                          className={`touch-target px-4 py-2 rounded-full text-xs border transition-colors tap-press focus-ring ${
                            active
                              ? "border-primary bg-primary/15 text-foreground"
                              : "border-border bg-background/40 text-muted-foreground md:hover:border-foreground/40 md:hover:text-foreground"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">{contactT.privacyNote}</p>

                {status === "error" && (
                  <p className="inline-flex items-center gap-2 text-xs text-destructive">
                    <AlertCircle className="w-4 h-4" />
                    {contactT.error}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="touch-target inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-foreground md:hover:text-primary tap-press focus-ring transition-colors disabled:opacity-50"
                  >
                    {status === "sending" ? (
                      <>
                        {contactT.sending}
                        <Loader2 className="w-5 h-5 animate-spin" />
                      </>
                    ) : (
                      <>
                        {contactT.send}
                        <ArrowUpRight className="w-6 h-6" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
