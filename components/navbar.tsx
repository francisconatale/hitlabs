"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LanguageSwitcher } from "./language-switcher"
import { TranslationDict, Locale } from "@/lib/i18n"

interface NavbarProps {
  navT: TranslationDict["navbar"]
  commonT: TranslationDict["common"]
  currentLocale: Locale
}

const SHRINK_DISTANCE = 140

type ActiveSection = "home" | "proyectos" | "features" | "contact"

function navLinkClass(isActive: boolean) {
  return `touch-target inline-flex items-center underline-offset-4 tap-surface focus-ring rounded-sm transition-colors ${
    isActive
      ? "text-primary underline decoration-primary"
      : "text-foreground/75 md:hover:text-primary md:hover:underline md:hover:decoration-primary"
  }`
}

export function Navbar({ navT, commonT, currentLocale }: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState<ActiveSection>(
    pathname.startsWith("/como-trabajamos") ? "features" : "home",
  )

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    let frameId = 0

    const updateActiveSection = () => {
      if (pathname.startsWith("/como-trabajamos")) {
        const contactEl = document.getElementById("home-contact")
        const atBottom =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40
        if (atBottom || (contactEl && contactEl.getBoundingClientRect().top <= window.innerHeight * 0.55)) {
          setActiveSection("contact")
        } else {
          setActiveSection("features")
        }
        return
      }

      if (pathname !== "/") {
        setActiveSection("home")
        return
      }

      const contactEl = document.getElementById("home-contact")
      const projectsEl = document.getElementById("proyectos")
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40

      if (
        atBottom ||
        (contactEl && contactEl.getBoundingClientRect().top <= window.innerHeight * 0.55)
      ) {
        setActiveSection("contact")
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= 160) {
        setActiveSection("proyectos")
      } else {
        setActiveSection("home")
      }
    }

    const applyProgress = () => {
      frameId = 0
      const progress = Math.min(Math.max(window.scrollY / SHRINK_DISTANCE, 0), 1)
      header.style.setProperty("--nav-progress", progress.toFixed(3))
      header.dataset.scrolled = progress > 0.05 ? "true" : "false"
      updateActiveSection()
    }

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(applyProgress)
      }
    }

    applyProgress()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [pathname])

  return (
    <header
      ref={headerRef}
      data-scrolled="false"
      style={
        {
          "--nav-progress": 0,
          paddingBlock: "calc(1.25rem - var(--nav-progress) * 0.875rem)",
          backgroundColor:
            "color-mix(in srgb, var(--background) calc(var(--nav-progress) * 88%), transparent)",
          borderBottomColor:
            "color-mix(in srgb, var(--border) calc(var(--nav-progress) * 65%), transparent)",
          backdropFilter: "blur(calc(var(--nav-progress) * 12px))",
          WebkitBackdropFilter: "blur(calc(var(--nav-progress) * 12px))",
        } as React.CSSProperties
      }
      className="fixed top-0 left-0 right-0 z-50 border-b border-transparent transition-[box-shadow] duration-200 will-change-[backdrop-filter,background-color,padding]"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left: Brand logo scales smoothly down on scroll */}
        <div className="justify-self-start">
          <Link
            href="/"
            aria-label="Sangre Pura"
            className="touch-target inline-flex items-center focus-ring rounded-sm"
          >
            <span
              aria-hidden="true"
              className="block aspect-[3/2] bg-primary"
              style={{
                height: "calc(4.75rem - var(--nav-progress) * 2rem)",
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
          style={{
            transform: "scale(calc(1 - var(--nav-progress) * 0.06))",
          }}
          className="hidden md:flex items-center justify-self-center gap-8 text-sm md:text-base font-medium tracking-tight origin-center will-change-transform"
        >
          <Link
            href="/"
            aria-current={activeSection === "home" ? "page" : undefined}
            className={navLinkClass(activeSection === "home")}
          >
            {navT.home}
          </Link>
          <Link
            href="/#proyectos"
            aria-current={activeSection === "proyectos" ? "location" : undefined}
            className={navLinkClass(activeSection === "proyectos")}
          >
            {navT.product}
          </Link>
          <Link
            href="/como-trabajamos"
            aria-current={activeSection === "features" ? "page" : undefined}
            className={navLinkClass(activeSection === "features")}
          >
            {navT.features}
          </Link>
        </nav>

        {/* Right: Subtle underlined contact link + language switcher */}
        <div
          style={{
            transform: "scale(calc(1 - var(--nav-progress) * 0.06))",
          }}
          className="justify-self-end flex items-center gap-5 text-sm md:text-base font-medium tracking-tight origin-right will-change-transform"
        >
          <a
            href="#home-contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={navLinkClass(activeSection === "contact")}
          >
            {commonT.contact}
          </a>
          <LanguageSwitcher currentLocale={currentLocale} />
        </div>
      </div>
    </header>
  )
}
