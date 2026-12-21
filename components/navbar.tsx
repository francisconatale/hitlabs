"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { LanguageSwitcher } from "./language-switcher"
import { TranslationDict, Locale } from "@/lib/i18n"

interface NavbarProps {
  navT: TranslationDict["navbar"]
  commonT: TranslationDict["common"]
  currentLocale: Locale
}

export function Navbar({ navT, commonT, currentLocale }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-gradient-to-b from-background/85 via-background/45 to-transparent py-4 md:py-5"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left: Brand logo */}
        <div className="justify-self-start">
          <Link
            href="/"
            aria-label="Sangre Pura"
            className="touch-target inline-flex items-center focus-ring rounded-sm"
          >
            <span
              aria-hidden="true"
              className="block w-28 md:w-36 aspect-[3/2] bg-primary"
              style={{
                maskImage: "url('/sangrepura-bold.png')",
                WebkitMaskImage: "url('/sangrepura-bold.png')",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "left center",
                WebkitMaskPosition: "left center",
              }}
            />
          </Link>
        </div>

        {/* Center: Subtle text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center justify-self-center gap-8 text-sm md:text-base font-medium tracking-tight text-foreground/75"
        >
          <a
            href="#"
            className="touch-target inline-flex items-center text-foreground underline underline-offset-4 decoration-foreground/60 md:hover:text-primary md:hover:decoration-primary tap-surface focus-ring rounded-sm transition-colors"
          >
            {navT.home}
          </a>
          <Link
            href="/proyectos"
            className="touch-target inline-flex items-center md:hover:text-primary md:hover:underline underline-offset-4 md:hover:decoration-primary tap-surface focus-ring rounded-sm transition-colors"
          >
            {navT.product}
          </Link>
          <a
            href="#servicios"
            className="touch-target inline-flex items-center md:hover:text-primary md:hover:underline underline-offset-4 md:hover:decoration-primary tap-surface focus-ring rounded-sm transition-colors"
          >
            {navT.features}
          </a>
        </nav>

        {/* Right: Subtle underlined contact link + language switcher */}
        <div className="justify-self-end flex items-center gap-5 text-sm md:text-base font-medium tracking-tight">
          <a
            href="#home-contact"
            className="touch-target inline-flex items-center text-foreground underline underline-offset-4 decoration-foreground/60 md:hover:text-primary md:hover:decoration-primary tap-surface focus-ring rounded-sm transition-colors"
          >
            {commonT.contact}
          </a>
          <LanguageSwitcher currentLocale={currentLocale} />
        </div>
      </div>
    </header>
  )
}
