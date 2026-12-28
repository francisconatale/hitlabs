import Image from "next/image"
import { FadeIn } from "@/components/motion-wrapper"

interface TrustedByProps {
  label: string
}

const TRUSTED_BRANDS = [
  { name: "Kioskito", logo: "/kioskito.svg", invertOnLight: false },
  { name: "Bien Hecho", logo: "/bienhecho.svg", invertOnLight: false },
  { name: "Zoka", logo: "/zoka-logo.png", invertOnLight: true },
  { name: "Agropilot", logo: "/agropilot-logo.png", invertOnLight: false },
] as const

export function TrustedBy({ label }: TrustedByProps) {
  return (
    <section aria-label={label} className="w-full bg-background text-foreground py-10 md:py-14">
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeIn
          duration={0.65}
          yOffset={16}
          className="pb-10 md:pb-12 border-b border-border/70"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground shrink-0">
              {label}
            </p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-12">
              {TRUSTED_BRANDS.map((brand) => (
                <li
                  key={brand.name}
                  className="inline-flex items-center gap-2.5 opacity-70 hover:opacity-100 transition-opacity duration-200"
                >
                  <Image
                    src={brand.logo}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                    className={
                      brand.invertOnLight
                        ? "w-7 h-5 object-contain invert dark:invert-0"
                        : "w-6 h-6 rounded-md grayscale contrast-125 object-contain"
                    }
                  />
                  <span className="font-display font-medium tracking-[-0.03em] text-lg sm:text-xl text-foreground">
                    {brand.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
