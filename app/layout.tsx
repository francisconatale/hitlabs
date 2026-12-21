import type { Metadata } from 'next'
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
  Anton,
  Oswald,
  Bebas_Neue,
  Archivo_Black,
  Unbounded,
  DM_Sans,
  Instrument_Sans,
  JetBrains_Mono,
} from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/components/language-provider'
import { LoaderProvider } from '@/components/loader-provider'
import { dictionaries, defaultLocale } from '@/lib/i18n'

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: '--font-instrument-sans'
})

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: '--font-bricolage'
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: '--font-jakarta'
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: '--font-space'
})

const syne = Syne({
  subsets: ["latin"],
  variable: '--font-syne'
})

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: '--font-anton'
})

const oswald = Oswald({
  subsets: ["latin"],
  variable: '--font-oswald'
})

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: '--font-bebas'
})

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: '--font-archivo'
})

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: '--font-unbounded'
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-dmsans'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains-mono'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://purasangre.dev'),
  title: `PURA SANGRE | ${dictionaries[defaultLocale].layout.titleSuffix}`,
  description: dictionaries[defaultLocale].layout.description,
  verification: {
    google: "HgfWs0opdYsJnLxJKTBmcg5x67klCbQf0ITXWpg52Ew",
  },
  appleWebApp: {
    title: 'PURA SANGRE',
  },
  openGraph: {
    title: `PURA SANGRE | ${dictionaries[defaultLocale].layout.titleSuffix}`,
    description: dictionaries[defaultLocale].layout.description,
    siteName: 'PURA SANGRE',
    type: 'website',
    url: 'https://purasangre.dev',
    images: [
      {
        url: '/purasangre-logo.svg',
        width: 1536,
        height: 1024,
        alt: 'PURA SANGRE',
      }
    ]
  },
  alternates: {
    canonical: 'https://purasangre.dev',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={defaultLocale}>
      <body className={`${instrumentSans.variable} ${bricolageGrotesque.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} ${syne.variable} ${anton.variable} ${oswald.variable} ${bebas.variable} ${archivoBlack.variable} ${unbounded.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'PURA SANGRE',
              url: 'https://purasangre.dev',
              logo: 'https://purasangre.dev/purasangre-logo.svg',
            })
          }}
        />
        <LanguageProvider>
          <LoaderProvider>
            {children}
          </LoaderProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
