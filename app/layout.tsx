import type React from "react"
import type { Metadata, Viewport } from "next"
import { Montserrat, Cormorant } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

// Separate viewport export as recommended in Next.js 14
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: "Miami Stairs",
  description: "Modern Luxury Stairs in Miami - Custom Staircase Design & Installation",
  generator: "Next.js",
  keywords: ["Miami Stairs", "Custom Staircases", "Luxury Stairs", "Modern Stairs", "Staircase Design Miami", "Stair Installation", "Floating Stairs", "Glass Railings"],
  authors: [{ name: "Miami Stairs" }],
  metadataBase: new URL('https://miamistairs.com'),
  verification: {
    google: "IeP03kcJ6XvERfiTUOgsXidgCrDOA1Y33w2ScQJMjq8",
  },
  openGraph: {
    title: "Miami Stairs - Modern Luxury Staircases",
    description: "Transform your space with custom-designed modern staircases. Miami's premier staircase design and installation service.",
    url: 'https://miamistairs.com',
    siteName: 'Miami Stairs',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg',
        width: 1200,
        height: 630,
        alt: 'Miami Stairs - Modern Luxury Staircases',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miami Stairs - Modern Luxury Staircases',
    description: 'Transform your space with custom-designed modern staircases. Miami\'s premier staircase design and installation service.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://miamistairs.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-padding-fix">
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17409116792"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17409116792');
            `,
          }}
        />
        
        {/* Structured Data - Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Miami Stairs",
              "description": "Custom staircase design and installation services in Miami. Specializing in modern floating staircases and luxury stair design.",
              "url": "https://miamistairs.com",
              "telephone": "+13055078886",
              "email": "info@miamistairs.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Miami",
                "addressRegion": "FL",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "25.7617",
                "longitude": "-80.1918"
              },
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              },
              "serviceType": "Staircase Design and Installation",
              "priceRange": "$$",
              "openingHours": "Mo-Fr 08:00-18:00",
              "image": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg",
              "logo": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png",
              "sameAs": [
                "https://miamistairs.com"
              ]
            })
          }}
        />
        
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Miami Stairs",
              "url": "https://miamistairs.com",
              "logo": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/MiamiStairs%20Logo%20V2%20Full%20Size-bnIeqptfoBb0ob9yLg8qkZGS5Kt8jy.png",
              "description": "Premier custom staircase design and installation company specializing in modern floating staircases and luxury stair solutions.",
              "foundingDate": "2020",
              "founder": {
                "@type": "Person",
                "name": "Miami Stairs Team"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+13055078886",
                "contactType": "customer service",
                "availableLanguage": "English"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Miami",
                "addressRegion": "FL",
                "addressCountry": "US"
              }
            })
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${cormorant.variable} ${montserrat.className} max-w-[100vw] overflow-x-hidden antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}