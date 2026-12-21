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

export const metadata: Metadata = {
  metadataBase: new URL('https://purasangre.dev'),
  title: `PURA SANGRE | ${dictionaries[defaultLocale].layout.titleSuffix}`,
  description: dictionaries[defaultLocale].layout.description,
  verification: {
    google: 'HgfWs0opdYsJnLxJKTBmcg5x67klCbQf0ITXWpg52Ew',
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
      },
    ],
  },
  alternates: {
    canonical: 'https://purasangre.dev',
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
              name: 'PURA SANGRE',
              url: 'https://purasangre.dev',
              logo: 'https://purasangre.dev/purasangre-logo.svg',
            }),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
