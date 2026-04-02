import { Metadata } from "next"
import { ParallaxHero } from "@/components/parallax-hero"
import { WhyChooseUs } from "@/components/why-choose-us"
import { TestimonialsSection } from "@/components/testimonials-section"
import { SiteHeader } from "@/components/site-header"
import { ScrollToTop } from "@/components/scroll-to-top"
import { SiteFooter } from "@/components/site-footer"
import { AbstractBackground } from "@/components/abstract-background"

export const metadata: Metadata = {
  title: "Miami Stairs - Modern Luxury Staircases & Custom Stair Design",
  description: "Transform your space with custom-designed modern staircases. Miami's premier staircase design and installation service. Free consultation + 10% off installation.",
  keywords: [
    "Miami Stairs",
    "Custom Staircases",
    "Luxury Stairs",
    "Modern Stairs",
    "Staircase Design Miami",
    "Stair Installation",
    "Floating Stairs",
    "Glass Railings",
    "Custom Stair Design",
    "Premium Staircases"
  ],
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
        alt: 'Modern Luxury Floating Staircase by Miami Stairs',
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
  alternates: {
    canonical: 'https://miamistairs.com',
  },
}

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Header is always on top */}
      <SiteHeader />
      
      {/* Hero section with its own background slideshow */}
      <div className="relative z-20">
        <ParallaxHero />
      </div>
      
      {/* WhyChooseUs section */}
      <WhyChooseUs />
      
      {/* Testimonials and footer with AbstractBackground */}
      <div className="relative">
        {/* Background positioned behind content with absolute positioning instead of fixed */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <AbstractBackground className="!absolute" />
          </div>
        </div>
        
        {/* Content positioned above background */}
        <div className="relative z-10">
          <TestimonialsSection />
          <SiteFooter />
        </div>
      </div>
      
      <ScrollToTop />
    </main>
  )
}

