import type { Metadata } from 'next'
import { Poppins, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Outpro.India | Sports & Adventure Event Management',
  description: 'Engineering extraordinary sports and adventure experiences. Professional event management for tournaments, corporate leagues, and adventure challenges in Jaipur.',
  keywords: ['sports events', 'adventure management', 'event organization', 'corporate events', 'tournaments', 'Jaipur', 'adventure sports'],
  authors: [{ name: 'Outpro.India', url: 'https://outpro.india' }],
  creator: 'Outpro.India',
  publisher: 'Outpro.India',
  robots: 'index, follow',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://outpro.india',
    siteName: 'Outpro.India',
    title: 'Outpro.India | Sports & Adventure Event Management',
    description: 'Engineering extraordinary sports and adventure experiences with precision and passion',
    images: [
      {
        url: 'https://outpro.india/logo.png',
        width: 1200,
        height: 630,
        alt: 'Outpro.India - Sports & Adventure Event Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Outpro.India | Sports & Adventure Event Management',
    description: 'Engineering extraordinary sports and adventure experiences',
    images: ['https://outpro.india/logo.png'],
  },
  alternates: {
    canonical: 'https://outpro.india',
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Engineering extraordinary sports and adventure experiences" />
        <meta name="theme-color" content="#0284c7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="canonical" href="https://outpro.india" />
        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Outpro.India',
              description: 'Sports and Adventure Event Management Company',
              url: 'https://outpro.india',
              logo: 'https://outpro.india/logo.png',
              image: 'https://outpro.india/logo.png',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Jaipur',
                addressRegion: 'Rajasthan',
                postalCode: '302001',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://www.linkedin.com/company/outpro',
                'https://twitter.com/outpro',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                email: 'contact@outpro.india',
              },
            }),
          }}
        />
      </head>
      <body className="bg-gradient-to-br from-dark-900 via-primary-900 to-dark-900 text-dark-100 antialiased">
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to main content
        </a>
        
        <Navigation />
        <main id="main-content" className="flex-1 focus:outline-none" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
