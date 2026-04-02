import { Metadata } from "next"
import { WhyChooseUs } from "@/components/why-choose-us"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AnimatedAboutContent } from "@/components/animated-about-content"
import { AbstractBackground } from "@/components/abstract-background"

export const metadata: Metadata = {
  title: "About Us | Miami Stairs - Custom Staircase Design Experts",
  description: "Learn about Miami Stairs - your trusted partner in custom stair design and installation. Discover our expertise in modern floating staircases and luxury stair solutions.",
  keywords: [
    "About Miami Stairs",
    "Custom Staircase Company",
    "Stair Design Experts",
    "Miami Stair Installers",
    "Professional Staircase Team",
    "Luxury Stair Specialists",
    "Modern Stair Designers"
  ],
  openGraph: {
    title: "About Us | Miami Stairs",
    description: "Learn about Miami Stairs - your trusted partner in custom stair design and installation. Discover our expertise in modern floating staircases and luxury stair solutions.",
    url: 'https://miamistairs.com/about',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg',
        width: 1200,
        height: 630,
        alt: 'About Miami Stairs - Custom Staircase Design Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Miami Stairs',
    description: 'Learn about Miami Stairs - your trusted partner in custom stair design and installation. Discover our expertise in modern floating staircases.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC01868.jpg-VavuW7eA6n0wb6KNKjgcW7LQ3oKYvQ.jpeg'],
  },
  alternates: {
    canonical: 'https://miamistairs.com/about',
  },
}

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden relative">
      {/* Apply the AbstractBackground for design consistency with Contact page */}
      <AbstractBackground className="z-0" />
      
      {/* Content with proper z-index to appear above background */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <SiteHeader />
        
        <div className="flex-grow">
          <div className="container relative px-4 py-16 md:py-24 mt-16">
            <AnimatedAboutContent />
          </div>
          
          {/* WhyChooseUs section moved outside the container for full width */}
          <div className="relative w-full">
            <WhyChooseUs />
          </div>
        </div>
        
        <SiteFooter />
      </div>
    </main>
  )
} 