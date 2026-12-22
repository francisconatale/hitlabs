import type { Metadata } from 'next'
import {
  Plus_Jakarta_Sans,
  Instrument_Sans,
  Instrument_Serif,
} from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/components/language-provider'
import { dictionaries, defaultLocale } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-instrument-serif',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

const siteTitle = `SANGRE PURA | ${dictionaries[defaultLocale].layout.titleSuffix}`
const siteDescription = dictionaries[defaultLocale].layout.description

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'SANGRE PURA',
  verification: {
    google: 'HgfWs0opdYsJnLxJKTBmcg5x67klCbQf0ITXWpg52Ew',
  },
  appleWebApp: {
    title: 'SANGRE PURA',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: 'SANGRE PURA',
    type: 'website',
    url: SITE_URL,
    locale: 'es_AR',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SANGRE PURA — Software a tu medida',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={defaultLocale}>
      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} ${plusJakarta.variable} font-sans bg-background text-foreground antialiased selection:bg-primary/15 selection:text-primary`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'SANGRE PURA',
              url: SITE_URL,
              logo: `${SITE_URL}/web-app-manifest-512x512.png`,
              description: siteDescription,
              sameAs: [
                'https://instagram.com/hit_labs',
                'https://linkedin.com/company/hitslabs',
              ],
            }),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
