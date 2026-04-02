import { Metadata } from "next"
import { DesignsSection } from "@/components/designs-section"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { AbstractBackground } from "@/components/abstract-background"

export const metadata: Metadata = {
  title: "Our Designs | Miami Stairs - Innovative Staircase Designs & Solutions",
  description: "Explore our innovative stair designs and architectural solutions at Miami Stairs. From modern floating stairs to traditional designs, we create stunning staircases that elevate your space.",
  keywords: [
    "Staircase Designs",
    "Custom Stair Design",
    "Modern Stair Designs",
    "Floating Staircase Designs",
    "Innovative Stair Solutions",
    "Architectural Staircase Design",
    "Luxury Stair Designs"
  ],
  openGraph: {
    title: "Our Designs | Miami Stairs",
    description: "Explore our innovative stair designs and architectural solutions. From modern floating stairs to traditional designs, we create stunning staircases that elevate your space.",
    url: 'https://miamistairs.com/designs',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg',
        width: 1200,
        height: 630,
        alt: 'Miami Stairs - Innovative Staircase Designs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Designs | Miami Stairs',
    description: 'Explore our innovative stair designs and architectural solutions. From modern floating stairs to traditional designs, we create stunning staircases.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg'],
  },
  alternates: {
    canonical: 'https://miamistairs.com/designs',
  },
}

export default function DesignsPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden relative">
      <AbstractBackground className="z-0" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <SiteHeader />
        <div className="flex-1">
          <DesignsSection />
        </div>
        <SiteFooter />
        <ScrollToTop />
      </div>
    </main>
  )
} 